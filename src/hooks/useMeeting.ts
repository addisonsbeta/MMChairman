import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { User } from '@supabase/supabase-js'
import { defaultMeeting } from '../data'
import { supabase, supabaseConfigured } from '../lib/supabase'
import type { MeetingDocument, MeetingPart, SyncState, WeekLoadState } from '../types'
import { loadWorkbookWeek, meetingFromWorkbook, normalizeWeekDate } from '../workbook'

const STORAGE_KEY = 'chairmans-run-sheet:meeting:v1'
const WEEK_STORAGE_PREFIX = 'chairmans-run-sheet:week:v2:'

function cloneDefault(): MeetingDocument {
  return JSON.parse(JSON.stringify(defaultMeeting)) as MeetingDocument
}

function loadLocal(): MeetingDocument {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return cloneDefault()
    const parsed = JSON.parse(raw) as MeetingDocument
    if (!parsed.parts?.length) return cloneDefault()
    if (parsed.isSample === undefined) parsed.isSample = true
    return parsed
  } catch {
    return cloneDefault()
  }
}

export function useMeeting() {
  const [meeting, setMeeting] = useState<MeetingDocument>(loadLocal)
  const [user, setUser] = useState<User | null>(null)
  const [sync, setSync] = useState<SyncState>({
    configured: supabaseConfigured,
    authenticated: false,
    status: supabaseConfigured ? 'connecting' : 'local',
  })
  const [weekLoad, setWeekLoad] = useState<WeekLoadState>({ status: 'idle' })
  const cloudReady = useRef(false)
  const meetingRef = useRef(meeting)

  useEffect(() => {
    meetingRef.current = meeting
    localStorage.setItem(STORAGE_KEY, JSON.stringify(meeting))
    if (meeting.weekDate) localStorage.setItem(`${WEEK_STORAGE_PREFIX}${meeting.weekDate}`, JSON.stringify(meeting))
  }, [meeting])

  const stamp = useCallback((next: MeetingDocument) => ({ ...next, updatedAt: new Date().toISOString() }), [])

  const updateMeeting = useCallback(
    (recipe: (current: MeetingDocument) => MeetingDocument) => {
      setMeeting((current) => stamp(recipe(current)))
    },
    [stamp],
  )

  const updatePart = useCallback(
    (partId: string, patch: Partial<MeetingPart>) => {
      updateMeeting((current) => ({
        ...current,
        parts: current.parts.map((part) => (part.id === partId ? { ...part, ...patch } : part)),
      }))
    },
    [updateMeeting],
  )

  const selectPart = useCallback(
    (partId: string) => {
      updateMeeting((current) => ({ ...current, currentPartId: partId }))
    },
    [updateMeeting],
  )

  const toggleTimer = useCallback(
    (partId: string) => {
      updateMeeting((current) => ({
        ...current,
        currentPartId: partId,
        parts: current.parts.map((part) => {
          if (part.id !== partId) {
            return part.timerStatus === 'running' ? { ...part, timerStatus: 'paused' } : part
          }
          return {
            ...part,
            timerStatus: part.timerStatus === 'running' ? 'paused' : 'running',
          }
        }),
      }))
    },
    [updateMeeting],
  )

  const resetTimer = useCallback(
    (partId: string) => updatePart(partId, { elapsedSec: 0, timerStatus: 'idle', completed: false }),
    [updatePart],
  )

  const finishPart = useCallback(
    (partId: string) => {
      updateMeeting((current) => {
        const index = current.parts.findIndex((part) => part.id === partId)
        const next = current.parts[index + 1]
        return {
          ...current,
          currentPartId: next?.id ?? partId,
          parts: current.parts.map((part) =>
            part.id === partId ? { ...part, timerStatus: 'finished', completed: true } : part,
          ),
        }
      })
    },
    [updateMeeting],
  )

  const addParticipant = useCallback(
    (name: string) => {
      const clean = name.trim()
      if (!clean) return
      updateMeeting((current) => ({
        ...current,
        participants: current.participants.includes(clean)
          ? current.participants
          : [...current.participants, clean].sort((a, b) => a.localeCompare(b)),
      }))
    },
    [updateMeeting],
  )

  const removeParticipant = useCallback(
    (name: string) => {
      updateMeeting((current) => ({
        ...current,
        participants: current.participants.filter((participant) => participant !== name),
        parts: current.parts.map((part) => ({
          ...part,
          participants: part.participants.filter((participant) => participant !== name),
        })),
      }))
    },
    [updateMeeting],
  )

  const switchWeek = useCallback(async (value: string, refresh = false) => {
    const weekDate = normalizeWeekDate(value)
    setWeekLoad({ status: 'loading', weekDate })
    try {
      if (!refresh) {
        let saved: MeetingDocument | null = null
        const raw = localStorage.getItem(`${WEEK_STORAGE_PREFIX}${weekDate}`)
        if (raw) {
          const local = JSON.parse(raw) as MeetingDocument
          if (local.parts?.length && !local.isSample) saved = local
        }

        const client = supabase
        if (client && user) {
          const { data, error } = await client
            .from('meeting_documents')
            .select('data, updated_at')
            .eq('user_id', user.id)
            .eq('document_id', weekDate)
            .maybeSingle()
          if (error) {
            setSync({ configured: true, authenticated: true, email: user.email, status: 'error', message: error.message })
          } else {
            const cloud = data?.data as MeetingDocument | undefined
            if (cloud?.parts?.length && (!saved || new Date(cloud.updatedAt).getTime() > new Date(saved.updatedAt).getTime())) {
              saved = cloud
            }
          }
        }

        if (saved) {
          setMeeting(saved)
          setWeekLoad({ status: 'idle', weekDate })
          return { error: null }
        }
      }
      const workbook = await loadWorkbookWeek(weekDate, refresh)
      const nextMeeting = meetingFromWorkbook(workbook, meetingRef.current.participants)
      setMeeting(nextMeeting)
      setWeekLoad({ status: 'idle', weekDate })
      return { error: null }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'That workbook week could not be loaded.'
      setWeekLoad({ status: 'error', weekDate, message })
      return { error: message }
    }
  }, [user])

  useEffect(() => {
    const running = meeting.parts.find((part) => part.timerStatus === 'running')
    if (!running) return
    const interval = window.setInterval(() => {
      setMeeting((current) => ({
        ...current,
        updatedAt: new Date().toISOString(),
        parts: current.parts.map((part) =>
          part.id === running.id ? { ...part, elapsedSec: part.elapsedSec + 1 } : part,
        ),
      }))
    }, 1000)
    return () => window.clearInterval(interval)
  }, [meeting.parts])

  useEffect(() => {
    const client = supabase
    if (!client) return

    let active = true
    client.auth.getSession().then(({ data }) => {
      if (!active) return
      setUser(data.session?.user ?? null)
    })
    const { data: listener } = client.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    return () => {
      active = false
      listener.subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    const client = supabase
    if (!client) return
    if (!user) {
      cloudReady.current = false
      setSync({ configured: true, authenticated: false, status: 'local' })
      return
    }

    let active = true
    setSync({ configured: true, authenticated: true, email: user.email, status: 'connecting' })
    client
      .from('meeting_documents')
      .select('data, updated_at')
      .eq('user_id', user.id)
      .eq('document_id', meetingRef.current.weekDate)
      .maybeSingle()
      .then(async ({ data, error }) => {
        if (!active) return
        if (error) {
          setSync({ configured: true, authenticated: true, email: user.email, status: 'error', message: error.message })
          return
        }
        const local = meetingRef.current
        const cloud = data?.data as MeetingDocument | undefined
        if (cloud && new Date(cloud.updatedAt).getTime() > new Date(local.updatedAt).getTime()) {
          setMeeting(cloud)
        } else if (!cloud) {
          await client.from('meeting_documents').upsert({
            user_id: user.id,
            document_id: local.weekDate,
            data: local,
            updated_at: local.updatedAt,
          })
        }
        cloudReady.current = true
        setSync({ configured: true, authenticated: true, email: user.email, status: 'synced' })
      })

    const channel = client
      .channel(`meeting-${user.id}`)
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'meeting_documents', filter: `user_id=eq.${user.id}` },
        (payload) => {
          const incoming = payload.new.data as MeetingDocument | undefined
          if (
            incoming
            && incoming.weekDate === meetingRef.current.weekDate
            && new Date(incoming.updatedAt).getTime() > new Date(meetingRef.current.updatedAt).getTime()
          ) {
            setMeeting(incoming)
          }
        },
      )
      .subscribe()

    return () => {
      active = false
      client.removeChannel(channel)
    }
  }, [user])

  useEffect(() => {
    const client = supabase
    if (!client || !user || !cloudReady.current) return
    setSync((current) => ({ ...current, status: 'saving' }))
    const timeout = window.setTimeout(async () => {
      const current = meetingRef.current
      const { error } = await client.from('meeting_documents').upsert({
        user_id: user.id,
        document_id: current.weekDate,
        data: current,
        updated_at: current.updatedAt,
      })
      setSync({
        configured: true,
        authenticated: true,
        email: user.email,
        status: error ? 'error' : 'synced',
        message: error?.message,
      })
    }, 1100)
    return () => window.clearTimeout(timeout)
  }, [meeting, user])

  const signIn = useCallback(async (email: string) => {
    const client = supabase
    if (!client) return { error: 'Supabase has not been configured yet.' }
    setSync({ configured: true, authenticated: false, status: 'connecting' })
    const { error } = await client.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}${import.meta.env.BASE_URL}` },
    })
    if (error) {
      setSync({ configured: true, authenticated: false, status: 'error', message: error.message })
      return { error: error.message }
    }
    return { error: null }
  }, [])

  const signOut = useCallback(async () => {
    await supabase?.auth.signOut()
  }, [])

  const currentPart = useMemo(
    () => meeting.parts.find((part) => part.id === meeting.currentPartId) ?? meeting.parts[0],
    [meeting],
  )

  const nextPart = useMemo(() => {
    const index = meeting.parts.findIndex((part) => part.id === currentPart.id)
    return meeting.parts[index + 1]
  }, [meeting.parts, currentPart.id])

  return {
    meeting,
    currentPart,
    nextPart,
    sync,
    weekLoad,
    updateMeeting,
    updatePart,
    selectPart,
    toggleTimer,
    resetTimer,
    finishPart,
    addParticipant,
    removeParticipant,
    switchWeek,
    signIn,
    signOut,
  }
}
