export type SectionId = 'opening' | 'treasures' | 'apply' | 'living' | 'conclusion'

export type PartKind =
  | 'song'
  | 'prayer'
  | 'comments'
  | 'talk'
  | 'discussion'
  | 'bible-reading'
  | 'student'
  | 'study'

export type TimerStatus = 'idle' | 'running' | 'paused' | 'finished'

export interface MeetingPart {
  id: string
  section: SectionId
  kind: PartKind
  title: string
  subtitle: string
  durationSec: number
  elapsedSec: number
  timerStatus: TimerStatus
  participants: string[]
  signNotes: string
  counselPoint: string
  commendationNotes: string
  counselNotes: string
  chairmanNotes: string
  completed: boolean
}

export interface MeetingDocument {
  id: string
  isSample: boolean
  weekLabel: string
  weekDate: string
  scripture: string
  sourceUrl?: string
  sourceStatus?: 'official' | 'manual'
  currentPartId: string
  participants: string[]
  parts: MeetingPart[]
  updatedAt: string
}

export interface WeekLoadState {
  status: 'idle' | 'loading' | 'error'
  weekDate?: string
  message?: string
}

export interface SyncState {
  configured: boolean
  authenticated: boolean
  email?: string
  status: 'local' | 'connecting' | 'synced' | 'saving' | 'error'
  message?: string
}
