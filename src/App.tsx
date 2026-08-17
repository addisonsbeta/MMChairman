import { FormEvent, ReactNode, useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowsClockwise,
  CalendarBlank,
  CaretDown,
  CaretRight,
  Check,
  CheckCircle,
  Cloud,
  CloudCheck,
  CloudSlash,
  GearSix,
  List,
  Moon,
  NotePencil,
  Pause,
  Play,
  Plus,
  SignOut,
  Sun,
  Timer,
  Trash,
  UserList,
  Users,
  WarningCircle,
  X,
} from '@phosphor-icons/react'
import { counselPoints, sectionMeta, sectionOrder } from './data'
import { useMeeting } from './hooks/useMeeting'
import type { MeetingPart, SectionId } from './types'
import { addWeeks, formatWeekLabel, normalizeWeekDate } from './workbook'

type MobileView = 'rundown' | 'editor' | 'notes'

const pad = (value: number) => String(value).padStart(2, '0')

function formatTime(totalSeconds: number) {
  const seconds = Math.max(0, Math.floor(totalSeconds))
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const remainder = seconds % 60
  return hours > 0 ? `${hours}:${pad(minutes)}:${pad(remainder)}` : `${minutes}:${pad(remainder)}`
}

function sectionClass(section: SectionId) {
  return `section-${section}`
}

function App() {
  const meetingState = useMeeting()
  const {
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
  } = meetingState
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('chairmans-run-sheet:theme')
    if (saved === 'light' || saved === 'dark') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  const [mobileView, setMobileView] = useState<MobileView>('editor')
  const [peopleOpen, setPeopleOpen] = useState(false)
  const [syncOpen, setSyncOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [weekOpen, setWeekOpen] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('chairmans-run-sheet:theme', theme)
  }, [theme])

  const selectAndEdit = (partId: string) => {
    selectPart(partId)
    setMobileView('editor')
  }

  const syncLabel = sync.authenticated
    ? sync.status === 'saving'
      ? 'Saving'
      : sync.status === 'error'
        ? 'Sync issue'
        : 'Synced'
    : sync.configured
      ? 'Connect sync'
      : 'Saved locally'

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand-block">
          <div className="brand-mark" aria-hidden="true"><List size={20} weight="bold" /></div>
          <div>
            <h1>Chairman&apos;s Run Sheet</h1>
            <p>Life and Ministry meeting</p>
          </div>
        </div>

        <button className="week-button" type="button" onClick={() => setWeekOpen(true)} aria-label={`Change meeting week. Current week: ${meeting.weekLabel}`}>
          <CalendarBlank size={19} aria-hidden="true" />
          <span className="week-copy">
            <strong>{meeting.weekLabel}</strong>
            <span className="week-scripture">{meeting.scripture}{meeting.isSample ? ' | Sample meeting' : ''}</span>
          </span>
          <CaretDown size={16} aria-hidden="true" />
        </button>

        <nav className="header-actions" aria-label="Application controls">
          <button className="header-button sync-button" type="button" onClick={() => setSyncOpen(true)} aria-label={syncLabel}>
            {sync.authenticated ? <CloudCheck size={19} /> : sync.configured ? <Cloud size={19} /> : <CloudSlash size={19} />}
            <span>{syncLabel}</span>
          </button>
          <button className="icon-button" type="button" onClick={() => setPeopleOpen(true)} aria-label="Manage participants">
            <UserList size={21} />
          </button>
          <button
            className="icon-button"
            type="button"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            aria-label={`Use ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button className="icon-button" type="button" onClick={() => setSettingsOpen(true)} aria-label="Meeting settings">
            <GearSix size={20} />
          </button>
        </nav>
      </header>

      <LiveBand
        part={currentPart}
        isSample={meeting.isSample}
        onToggle={() => toggleTimer(currentPart.id)}
        onReset={() => resetTimer(currentPart.id)}
        onFinish={() => finishPart(currentPart.id)}
      />

      <SectionStrip currentSection={currentPart.section} onSelect={(section) => {
        const first = meeting.parts.find((part) => part.section === section)
        if (first) selectAndEdit(first.id)
      }} />

      <div className="mobile-tabs" role="tablist" aria-label="Workspace panels">
        <button id="tab-rundown" aria-controls="panel-rundown" className={mobileView === 'rundown' ? 'active' : ''} onClick={() => setMobileView('rundown')} role="tab" aria-selected={mobileView === 'rundown'}>
          <List size={18} /> Rundown
        </button>
        <button id="tab-editor" aria-controls="panel-editor" className={mobileView === 'editor' ? 'active' : ''} onClick={() => setMobileView('editor')} role="tab" aria-selected={mobileView === 'editor'}>
          <NotePencil size={18} /> Part
        </button>
        <button id="tab-notes" aria-controls="panel-notes" className={mobileView === 'notes' ? 'active' : ''} onClick={() => setMobileView('notes')} role="tab" aria-selected={mobileView === 'notes'}>
          <Users size={18} /> Notes
        </button>
      </div>

      <main className="workspace">
        <Rundown
          parts={meeting.parts}
          currentPartId={currentPart.id}
          activeOnMobile={mobileView === 'rundown'}
          onSelect={selectAndEdit}
        />
        <PartEditor
          part={currentPart}
          participants={meeting.participants}
          isSample={meeting.isSample}
          activeOnMobile={mobileView === 'editor'}
          onUpdate={(patch) => updatePart(currentPart.id, patch)}
          onManagePeople={() => setPeopleOpen(true)}
        />
        <NotesPanel
          part={currentPart}
          nextPart={nextPart}
          activeOnMobile={mobileView === 'notes'}
          onUpdate={(patch) => updatePart(currentPart.id, patch)}
          onSelectNext={() => nextPart && selectAndEdit(nextPart.id)}
        />
      </main>

      <footer className="meeting-footer">
        <span>Based on the Life and Ministry meeting order. Not affiliated with JW.ORG.</span>
        <span>{meeting.parts.filter((part) => part.completed).length} of {meeting.parts.length} parts complete</span>
      </footer>

      {peopleOpen && (
        <PeopleDialog
          participants={meeting.participants}
          onAdd={addParticipant}
          onRemove={removeParticipant}
          onClose={() => setPeopleOpen(false)}
        />
      )}
      {syncOpen && (
        <SyncDialog
          sync={sync}
          onSignIn={signIn}
          onSignOut={signOut}
          onClose={() => setSyncOpen(false)}
        />
      )}
      {settingsOpen && (
        <SettingsDialog
          weekLabel={meeting.weekLabel}
          weekDate={meeting.weekDate}
          scripture={meeting.scripture}
          isSample={meeting.isSample}
          onSave={(values) => updateMeeting((current) => ({ ...current, ...values, sourceStatus: 'manual', sourceUrl: undefined }))}
          onClose={() => setSettingsOpen(false)}
        />
      )}
      {weekOpen && (
        <WeekDialog
          currentWeekDate={meeting.weekDate}
          currentWeekLabel={meeting.weekLabel}
          scripture={meeting.scripture}
          sourceUrl={meeting.sourceUrl}
          isSample={meeting.isSample}
          weekLoad={weekLoad}
          onSelect={switchWeek}
          onClose={() => setWeekOpen(false)}
        />
      )}
    </div>
  )
}

function LiveBand({
  part,
  isSample,
  onToggle,
  onReset,
  onFinish,
}: {
  part: MeetingPart
  isSample: boolean
  onToggle: () => void
  onReset: () => void
  onFinish: () => void
}) {
  const overtime = part.elapsedSec > part.durationSec
  const remaining = part.durationSec - part.elapsedSec
  const timerAnnouncement = overtime
    ? 'The current part is over its allotted time.'
    : part.timerStatus === 'running'
      ? 'Timer running.'
      : part.timerStatus === 'paused'
        ? 'Timer paused.'
        : part.timerStatus === 'finished'
          ? 'Part finished.'
          : 'Timer ready.'
  const participant = part.participants.join(' & ') || 'Not assigned yet'
  const cue = part.signNotes.trim() || part.chairmanNotes.trim() || part.subtitle
  const cueLabel = part.signNotes.trim() ? 'ASL title cue' : part.chairmanNotes.trim() ? 'Chairman cue' : 'Workbook detail'
  return (
    <section className={`live-band ${sectionClass(part.section)}`} aria-label="Current part and timer">
      <div className="live-glance">
        <div className="live-identity">
          <div className="live-section-line">
            <span>{sectionMeta[part.section].label}</span>
            {isSample && <span className="live-sample">Sample data</span>}
          </div>
          <h2>{part.title}</h2>
          <p>{part.subtitle}</p>
        </div>
        <div className="live-assignment">
          <span>Participant</span>
          <strong>{participant}</strong>
        </div>
        <div className={`live-cue ${part.signNotes.trim() ? 'has-sign-cue' : ''}`}>
          <span>{cueLabel}</span>
          <p>{cue}</p>
        </div>
      </div>

      <div className={`timer-display ${overtime ? 'is-overtime' : ''}`}>
        <div>
          <span className="timer-value">{formatTime(part.elapsedSec)}</span>
          <span className="timer-caption">Elapsed</span>
        </div>
        <div className="timer-divider" aria-hidden="true" />
        <div>
          <span className="timer-value allotted">{formatTime(part.durationSec)}</span>
          <span className="timer-caption">Allotted</span>
        </div>
        <span className="remaining-time">
          {overtime ? `${formatTime(Math.abs(remaining))} over` : `${formatTime(remaining)} remaining`}
        </span>
      </div>
      <span className="sr-only" aria-live="polite">{timerAnnouncement}</span>

      <div className="timer-actions">
        <button className="timer-primary" type="button" onClick={onToggle}>
          {part.timerStatus === 'running' ? <Pause size={24} weight="fill" /> : <Play size={24} weight="fill" />}
          {part.timerStatus === 'running' ? 'Pause' : part.elapsedSec > 0 ? 'Resume' : 'Start'}
        </button>
        <button type="button" onClick={onReset}>
          <ArrowsClockwise size={20} /> Reset
        </button>
        <button type="button" onClick={onFinish}>
          <Check size={20} /> Finish
        </button>
      </div>
    </section>
  )
}

function SectionStrip({ currentSection, onSelect }: { currentSection: SectionId; onSelect: (section: SectionId) => void }) {
  return (
    <nav className="section-strip" aria-label="Meeting sections">
      {sectionOrder.map((section) => (
        <button
          key={section}
          type="button"
          className={`${sectionClass(section)} ${section === currentSection ? 'active' : ''}`}
          onClick={() => onSelect(section)}
          aria-current={section === currentSection ? 'step' : undefined}
        >
          {sectionMeta[section].shortLabel}
        </button>
      ))}
    </nav>
  )
}

function Rundown({
  parts,
  currentPartId,
  activeOnMobile,
  onSelect,
}: {
  parts: MeetingPart[]
  currentPartId: string
  activeOnMobile: boolean
  onSelect: (partId: string) => void
}) {
  const total = parts.reduce((sum, part) => sum + part.durationSec, 0)
  return (
    <aside id="panel-rundown" role="tabpanel" aria-labelledby="tab-rundown" className={`panel rundown-panel mobile-panel ${activeOnMobile ? 'mobile-active' : ''}`}>
      <div className="panel-heading">
        <div>
          <h2>Meeting rundown</h2>
          <p>{formatTime(total)} scheduled</p>
        </div>
        <Timer size={21} />
      </div>
      <div className="rundown-scroll">
        {sectionOrder.map((section) => {
          const sectionParts = parts.filter((part) => part.section === section)
          const sectionTotal = sectionParts.reduce((sum, part) => sum + part.durationSec, 0)
          return (
            <section className="rundown-section" key={section}>
              <div className={`rundown-section-bar ${sectionClass(section)}`}>
                <span>{sectionMeta[section].label}</span>
                <span>{formatTime(sectionTotal)}</span>
              </div>
              <div className="part-list">
                {sectionParts.map((part) => {
                  const overtime = part.elapsedSec > part.durationSec
                  return (
                    <button
                      type="button"
                      key={part.id}
                      className={`part-row ${part.id === currentPartId ? 'active' : ''}`}
                      onClick={() => onSelect(part.id)}
                      aria-current={part.id === currentPartId ? 'step' : undefined}
                    >
                      <span className="part-state" aria-hidden="true">
                        {part.completed ? <CheckCircle size={18} weight="fill" /> : part.timerStatus === 'running' ? <Pause size={15} weight="fill" /> : <CaretRight size={16} />}
                      </span>
                      <span className="part-copy">
                        <strong>{part.title}</strong>
                        <small>{part.participants.join(' & ') || part.subtitle}</small>
                      </span>
                      <span className={`part-time ${overtime ? 'is-overtime' : ''}`}>
                        {part.elapsedSec > 0 ? formatTime(part.elapsedSec) : formatTime(part.durationSec)}
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>
    </aside>
  )
}

function PartEditor({
  part,
  participants,
  isSample,
  activeOnMobile,
  onUpdate,
  onManagePeople,
}: {
  part: MeetingPart
  participants: string[]
  isSample: boolean
  activeOnMobile: boolean
  onUpdate: (patch: Partial<MeetingPart>) => void
  onManagePeople: () => void
}) {
  const counselEligible = part.kind === 'bible-reading' || part.section === 'apply'
  const titleNotesRelevant = ['talk', 'bible-reading', 'student', 'discussion', 'study'].includes(part.kind)
  const availableCounselPoints = part.counselPoint && !counselPoints.includes(part.counselPoint)
    ? [part.counselPoint, ...counselPoints]
    : counselPoints
  const toggleParticipant = (name: string) => {
    const selected = part.participants.includes(name)
    onUpdate({ participants: selected ? part.participants.filter((item) => item !== name) : [...part.participants, name] })
  }

  return (
    <section id="panel-editor" role="tabpanel" aria-labelledby="tab-editor" className={`panel editor-panel mobile-panel ${sectionClass(part.section)} ${activeOnMobile ? 'mobile-active' : ''}`}>
      <div className="editor-heading">
        <div>
          <h2>{part.title}</h2>
          <p>{part.subtitle}</p>
        </div>
        <div className="editor-badges">
          {isSample && <span className="sample-note">Sample data</span>}
          <span className="autosave-note"><Check size={15} /> Auto-saved</span>
        </div>
      </div>

      <div className="editor-form">
        <div className="field-grid title-grid">
          <label className="field-block">
            <span>Part title</span>
            <input value={part.title} onChange={(event) => onUpdate({ title: event.target.value })} />
          </label>
          <label className="field-block time-field">
            <span>Minutes</span>
            <input
              type="number"
              min="1"
              max="60"
              inputMode="numeric"
              value={Math.round(part.durationSec / 60)}
              onChange={(event) => onUpdate({ durationSec: Math.max(60, Number(event.target.value) * 60) })}
            />
          </label>
        </div>

        <label className="field-block">
          <span>Workbook detail</span>
          <input value={part.subtitle} onChange={(event) => onUpdate({ subtitle: event.target.value })} />
        </label>

        <fieldset className="participant-fieldset">
          <div className="fieldset-heading">
            <div>
              <legend>Participants</legend>
              <p>Select the student, assistant, speaker, reader, or prayer assignment.</p>
            </div>
            <button type="button" className="text-button" onClick={onManagePeople}><Plus size={17} /> Manage names</button>
          </div>
          <div className="participant-options">
            {participants.map((name) => (
              <label key={name} className={part.participants.includes(name) ? 'selected' : ''}>
                <input
                  type="checkbox"
                  checked={part.participants.includes(name)}
                  onChange={() => toggleParticipant(name)}
                />
                <span>{name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {titleNotesRelevant && (
          <label className="field-block grow-field">
            <span>How to sign the title</span>
            <textarea
              rows={5}
              value={part.signNotes}
              onChange={(event) => onUpdate({ signNotes: event.target.value })}
              placeholder="Record key signs, placement, role shifts, or a short ASL gloss."
            />
            <small>Keep this visible while introducing the part.</small>
          </label>
        )}

        {counselEligible && (
          <label className="field-block">
            <span>Assigned counsel point</span>
            <select value={part.counselPoint} onChange={(event) => onUpdate({ counselPoint: event.target.value })}>
              {availableCounselPoints.map((point) => <option key={point}>{point}</option>)}
            </select>
          </label>
        )}

        {!titleNotesRelevant && part.kind === 'comments' && (
          <label className="field-block grow-field">
            <span>{part.section === 'opening' ? 'Opening comments' : 'Concluding comments'}</span>
            <textarea
              rows={8}
              value={part.chairmanNotes}
              onChange={(event) => onUpdate({ chairmanNotes: event.target.value })}
              placeholder="Write the comments you want at hand."
            />
          </label>
        )}
      </div>
    </section>
  )
}

function NotesPanel({
  part,
  nextPart,
  activeOnMobile,
  onUpdate,
  onSelectNext,
}: {
  part: MeetingPart
  nextPart?: MeetingPart
  activeOnMobile: boolean
  onUpdate: (patch: Partial<MeetingPart>) => void
  onSelectNext: () => void
}) {
  const counselEligible = part.kind === 'bible-reading' || part.section === 'apply'
  return (
    <aside id="panel-notes" role="tabpanel" aria-labelledby="tab-notes" className={`panel notes-panel mobile-panel ${activeOnMobile ? 'mobile-active' : ''}`}>
      {nextPart && (
        <section className="next-cue">
          <div className="notes-section-heading">
            <span>Up next</span>
            <span>{formatTime(nextPart.durationSec)}</span>
          </div>
          <button type="button" onClick={onSelectNext}>
            <div>
              <strong>{nextPart.title}</strong>
              <span>{nextPart.participants.join(' & ') || nextPart.subtitle}</span>
            </div>
            <CaretRight size={19} />
          </button>
        </section>
      )}

      {counselEligible ? (
        <section className="counsel-sheet">
          <div className="notes-section-heading">
            <span>Commendation and counsel</span>
            <span>About 1 min.</span>
          </div>
          <div className="counsel-point-readout">
            <span>Counsel point</span>
            <strong>{part.counselPoint}</strong>
          </div>
          <label className="field-block">
            <span>Commendation</span>
            <textarea
              rows={5}
              value={part.commendationNotes}
              onChange={(event) => onUpdate({ commendationNotes: event.target.value })}
              placeholder="What did the student do well?"
            />
          </label>
          <label className="field-block">
            <span>Counsel, if needed</span>
            <textarea
              rows={5}
              value={part.counselNotes}
              onChange={(event) => onUpdate({ counselNotes: event.target.value })}
              placeholder="Note a kind, specific suggestion."
            />
          </label>
        </section>
      ) : (
        <section className="chairman-sheet">
          <div className="notes-section-heading"><span>Chairman notes</span></div>
          <label className="field-block">
            <span>Notes for this part</span>
            <textarea
              rows={10}
              value={part.chairmanNotes}
              onChange={(event) => onUpdate({ chairmanNotes: event.target.value })}
              placeholder="Add an introduction, transition, reminder, or observation."
            />
          </label>
        </section>
      )}

      <section className="chairman-reminders">
        <div className="notes-section-heading"><span>Chairman reminders</span></div>
        <ul>
          <li><Check size={16} /> Keep comments between parts very brief.</li>
          <li><Check size={16} /> Do not announce the counsel point before the assignment.</li>
          <li><Check size={16} /> Finish the meeting on time.</li>
        </ul>
      </section>
    </aside>
  )
}

function ModalFrame({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const modalRef = useRef<HTMLElement>(null)
  const restoreFocusRef = useRef<HTMLElement | null>(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    restoreFocusRef.current = document.activeElement as HTMLElement | null
    const modal = modalRef.current
    const focusable = modal?.querySelector<HTMLElement>('[data-autofocus]')
      ?? modal?.querySelector<HTMLElement>('input, select, textarea, button, [tabindex]:not([tabindex="-1"])')
    focusable?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab' || !modal) return
      const items = Array.from(modal.querySelectorAll<HTMLElement>('input, select, textarea, button, [tabindex]:not([tabindex="-1"])'))
        .filter((item) => !item.hasAttribute('disabled'))
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      restoreFocusRef.current?.focus()
    }
  }, [])

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section ref={modalRef} className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-heading">
          <h2 id="modal-title">{title}</h2>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close"><X size={20} /></button>
        </div>
        {children}
      </section>
    </div>
  )
}

function PeopleDialog({
  participants,
  onAdd,
  onRemove,
  onClose,
}: {
  participants: string[]
  onAdd: (name: string) => void
  onRemove: (name: string) => void
  onClose: () => void
}) {
  const [name, setName] = useState('')
  const submit = (event: FormEvent) => {
    event.preventDefault()
    onAdd(name)
    setName('')
  }
  return (
    <ModalFrame title="Participants" onClose={onClose}>
      <form className="add-person-form" onSubmit={submit}>
        <label className="field-block">
          <span>Add a name</span>
          <div className="inline-field">
            <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Participant name" data-autofocus="true" />
            <button className="primary-button" type="submit"><Plus size={18} /> Add</button>
          </div>
        </label>
      </form>
      <div className="people-list">
        {participants.map((participant) => (
          <div key={participant}>
            <span>{participant}</span>
            <button type="button" className="icon-button danger-button" onClick={() => onRemove(participant)} aria-label={`Remove ${participant}`}>
              <Trash size={18} />
            </button>
          </div>
        ))}
      </div>
    </ModalFrame>
  )
}

function SyncDialog({
  sync,
  onSignIn,
  onSignOut,
  onClose,
}: {
  sync: ReturnType<typeof useMeeting>['sync']
  onSignIn: (email: string) => Promise<{ error: string | null }>
  onSignOut: () => Promise<void>
  onClose: () => void
}) {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    const result = await onSignIn(email)
    if (result.error) setError(result.error)
    else setSent(true)
  }
  return (
    <ModalFrame title="Cross-device sync" onClose={onClose}>
      {!sync.configured ? (
        <div className="sync-empty">
          <CloudSlash size={30} />
          <h3>Local mode is ready</h3>
          <p>Your changes are saved in this browser. Add Supabase project values during deployment to enable secure sign-in and syncing between devices.</p>
          <code>VITE_SUPABASE_URL</code>
          <code>VITE_SUPABASE_ANON_KEY</code>
        </div>
      ) : sync.authenticated ? (
        <div className="sync-empty">
          <CloudCheck size={30} />
          <h3>Synced across devices</h3>
          <p>Signed in as {sync.email}. Changes save automatically.</p>
          <button type="button" className="secondary-button" onClick={() => void onSignOut()}><SignOut size={18} /> Sign out</button>
        </div>
      ) : sent ? (
        <div className="sync-empty">
          <Cloud size={30} />
          <h3>Check your email</h3>
          <p>Use the secure link sent to {email} to finish signing in.</p>
        </div>
      ) : (
        <form className="sync-form" onSubmit={submit}>
          <p>Use the same email on your iPhone, iPad, and Mac. We will email you a secure sign-in link.</p>
          <label className="field-block">
            <span>Email address</span>
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required data-autofocus="true" />
          </label>
          {error && <p className="form-error"><WarningCircle size={17} /> {error}</p>}
          <button className="primary-button" type="submit"><Cloud size={18} /> Email sign-in link</button>
        </form>
      )}
    </ModalFrame>
  )
}

function WeekDialog({
  currentWeekDate,
  currentWeekLabel,
  scripture,
  sourceUrl,
  isSample,
  weekLoad,
  onSelect,
  onClose,
}: {
  currentWeekDate: string
  currentWeekLabel: string
  scripture: string
  sourceUrl?: string
  isSample: boolean
  weekLoad: ReturnType<typeof useMeeting>['weekLoad']
  onSelect: (weekDate: string, refresh?: boolean) => Promise<{ error: string | null }>
  onClose: () => void
}) {
  const [anchor, setAnchor] = useState(() => normalizeWeekDate(currentWeekDate || new Date()))
  const [jumpDate, setJumpDate] = useState(anchor)
  const choices = Array.from({ length: 7 }, (_item, index) => addWeeks(anchor, index - 3))
  const loading = weekLoad.status === 'loading'

  const choose = async (weekDate: string, refresh = false) => {
    const result = await onSelect(weekDate, refresh)
    if (!result.error) onClose()
  }

  return (
    <ModalFrame title="Choose meeting week" onClose={onClose}>
      <div className="week-dialog">
        <section className="current-week-summary">
          <CalendarBlank size={24} aria-hidden="true" />
          <div>
            <strong>{currentWeekLabel}</strong>
            <span>{scripture}</span>
          </div>
          <span className={`source-status ${isSample ? 'sample' : ''}`}>{isSample ? 'Sample data' : 'Official workbook'}</span>
        </section>

        <div className="week-range-controls">
          <button type="button" className="icon-button" onClick={() => setAnchor(addWeeks(anchor, -7))} aria-label="Show earlier weeks"><ArrowLeft size={18} /></button>
          <span>Select a week</span>
          <button type="button" className="icon-button" onClick={() => setAnchor(addWeeks(anchor, 7))} aria-label="Show later weeks"><ArrowRight size={18} /></button>
        </div>

        <div className="week-options">
          {choices.map((weekDate) => (
            <button
              key={weekDate}
              type="button"
              className={weekDate === currentWeekDate ? 'selected' : ''}
              disabled={loading}
              onClick={() => void choose(weekDate, isSample && weekDate === currentWeekDate)}
            >
              <span>{formatWeekLabel(weekDate)}</span>
              {weekDate === currentWeekDate && <strong>Current</strong>}
            </button>
          ))}
        </div>

        <form className="week-jump" onSubmit={(event) => { event.preventDefault(); void choose(normalizeWeekDate(jumpDate)) }}>
          <label className="field-block">
            <span>Jump to a date</span>
            <input type="date" value={jumpDate} onChange={(event) => setJumpDate(event.target.value)} />
          </label>
          <button type="submit" className="secondary-button" disabled={loading}>Load week</button>
        </form>

        {loading && <p className="week-message loading"><ArrowsClockwise size={17} /> Loading the official workbook…</p>}
        {weekLoad.status === 'error' && <p className="week-message error"><WarningCircle size={17} /> {weekLoad.message} Try another week or use Meeting settings to enter it manually.</p>}

        <div className="week-source-row">
          <span>Your participants and saved weeks stay on this device.</span>
          {sourceUrl && <a href={sourceUrl} target="_blank" rel="noreferrer">View this week on WOL</a>}
        </div>
      </div>
    </ModalFrame>
  )
}

function SettingsDialog({
  weekLabel,
  weekDate,
  scripture,
  isSample,
  onSave,
  onClose,
}: {
  weekLabel: string
  weekDate: string
  scripture: string
  isSample: boolean
  onSave: (values: { weekLabel: string; weekDate: string; scripture: string; isSample: boolean }) => void
  onClose: () => void
}) {
  const [values, setValues] = useState({ weekLabel, weekDate, scripture, isSample })
  const submit = (event: FormEvent) => {
    event.preventDefault()
    onSave(values)
    onClose()
  }
  return (
    <ModalFrame title="Meeting details" onClose={onClose}>
      <form className="settings-form" onSubmit={submit}>
        <label className="field-block">
          <span>Week label</span>
          <input value={values.weekLabel} onChange={(event) => setValues({ ...values, weekLabel: event.target.value })} data-autofocus="true" />
        </label>
        <label className="field-block">
          <span>Week starting</span>
          <input type="date" value={values.weekDate} onChange={(event) => setValues({ ...values, weekDate: event.target.value })} />
        </label>
        <label className="field-block">
          <span>Weekly Bible reading</span>
          <input value={values.scripture} onChange={(event) => setValues({ ...values, scripture: event.target.value })} />
        </label>
        <label className="sample-toggle">
          <input type="checkbox" checked={values.isSample} onChange={(event) => setValues({ ...values, isSample: event.target.checked })} />
          <span>Show that this meeting contains sample data</span>
        </label>
        <button className="primary-button" type="submit"><Check size={18} /> Save meeting</button>
      </form>
    </ModalFrame>
  )
}

export default App
