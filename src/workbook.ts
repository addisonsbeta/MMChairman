import type { MeetingDocument, MeetingPart, PartKind, SectionId } from './types'
import generatedWeeks from './workbook.generated.json'

export interface WorkbookPart {
  section: SectionId
  kind: PartKind
  title: string
  subtitle: string
  minutes: number
  counselPoint?: string
}

export interface WorkbookWeek {
  weekDate: string
  weekLabel: string
  scripture: string
  sourceUrl: string
  parts: WorkbookPart[]
}

const WOL_ORIGIN = 'https://wol.jw.org'

const officialWeeks: Record<string, WorkbookWeek> = {
  '2026-08-10': {
    weekDate: '2026-08-10',
    weekLabel: 'August 10-16, 2026',
    scripture: 'Jeremiah 24-25',
    sourceUrl: `${WOL_ORIGIN}/en/wol/d/r1/lp-e/202026246`,
    parts: [
      p('opening', 'song', 'Opening Song', 'Song 124', 4),
      p('opening', 'prayer', 'Opening Prayer', 'Prayer assignment', 1),
      p('opening', 'comments', 'Opening Comments', 'Generate anticipation for the program', 1),
      p('treasures', 'talk', 'What Made “Figs” Good or Bad?', 'Repentant exiled Jews were like good figs', 10),
      p('treasures', 'discussion', 'Spiritual Gems', 'Jeremiah 24-25', 10),
      p('treasures', 'bible-reading', 'Bible Reading', 'Jeremiah 24:1-10', 4, 'th study 5'),
      p('apply', 'student', 'Starting a Conversation', 'House to house — adapt a timely topic to the person', 4, 'lmd lesson 2 point 5'),
      p('apply', 'student', 'Following Up', 'Informal witnessing — share a truth from appendix A', 4, 'lmd lesson 9 point 5'),
      p('apply', 'student', 'Making Disciples', 'Encourage a Bible student struggling with an addiction', 4, 'lmd lesson 12 point 4'),
      p('living', 'song', 'Song', 'Song 65', 4),
      p('living', 'talk', 'Local Needs', 'Congregation application', 15),
      p('living', 'study', 'Congregation Bible Study', 'wcg chapter 3', 30),
      p('conclusion', 'comments', 'Concluding Comments', 'Review, preview, and announcements', 3),
      p('conclusion', 'song', 'Closing Song', 'Song 137', 4),
      p('conclusion', 'prayer', 'Closing Prayer', 'Prayer assignment', 1),
    ],
  },
  '2026-08-17': {
    weekDate: '2026-08-17',
    weekLabel: 'August 17-23, 2026',
    scripture: 'Jeremiah 26-28',
    sourceUrl: `${WOL_ORIGIN}/en/wol/d/r1/lp-e/202026247`,
    parts: [
      p('opening', 'song', 'Opening Song', 'Song 77', 4),
      p('opening', 'prayer', 'Opening Prayer', 'Prayer assignment', 1),
      p('opening', 'comments', 'Opening Comments', 'Generate anticipation for the program', 1),
      p('treasures', 'talk', 'Do Not Be Fooled by False Prophets', 'God’s prophet Jeremiah gave lifesaving direction', 10),
      p('treasures', 'discussion', 'Spiritual Gems', 'Jeremiah 26-28', 10),
      p('treasures', 'bible-reading', 'Bible Reading', 'Jeremiah 28:5-17', 4, 'th study 5'),
      p('apply', 'student', 'Starting a Conversation', 'Public witnessing', 3, 'lmd lesson 1 point 4'),
      p('apply', 'student', 'Following Up', 'House to house — share a truth from appendix A', 4, 'lmd lesson 9 point 3'),
      p('apply', 'student', 'Making Disciples', 'lff lesson 20 introduction and points 1-3', 5, 'lmd lesson 11 point 4'),
      p('living', 'song', 'Song', 'Song 16', 4),
      p('living', 'talk', 'Local Needs', 'Congregation application', 15),
      p('living', 'study', 'Congregation Bible Study', 'wcg chapter 4', 30),
      p('conclusion', 'comments', 'Concluding Comments', 'Review, preview, and announcements', 3),
      p('conclusion', 'song', 'Closing Song', 'Song 71', 4),
      p('conclusion', 'prayer', 'Closing Prayer', 'Prayer assignment', 1),
    ],
  },
  '2026-08-24': {
    weekDate: '2026-08-24',
    weekLabel: 'August 24-30, 2026',
    scripture: 'Jeremiah 29-30',
    sourceUrl: `${WOL_ORIGIN}/en/wol/d/r1/lp-e/202026248`,
    parts: [
      p('opening', 'song', 'Opening Song', 'Song 12', 4),
      p('opening', 'prayer', 'Opening Prayer', 'Prayer assignment', 1),
      p('opening', 'comments', 'Opening Comments', 'Generate anticipation for the program', 1),
      p('treasures', 'talk', 'Jehovah Disciplines His Servants to the Proper Degree', 'Repentant Jews would search for Jehovah with all their heart', 10),
      p('treasures', 'discussion', 'Spiritual Gems', 'Jeremiah 29-30', 10),
      p('treasures', 'bible-reading', 'Bible Reading', 'Jeremiah 30:1-11', 4, 'th study 2'),
      p('apply', 'student', 'Starting a Conversation', 'House to house — introduce the September campaign and offer a Bible study', 4, 'lmd lesson 3 point 4'),
      p('apply', 'student', 'Starting a Conversation', 'Public witnessing — introduce the September campaign', 3, 'lmd lesson 1 point 5'),
      p('apply', 'student', 'Talk', 'What Is the Meaning of Jeremiah 29:11?', 5, 'th study 1'),
      p('living', 'song', 'Song', 'Song 3', 4),
      p('living', 'discussion', 'Jehovah Gives His Servants Hope', 'Discussion', 10),
      p('living', 'talk', 'Special Campaign in September', 'Talk by the service overseer', 5),
      p('living', 'study', 'Congregation Bible Study', 'wcg chapter 5', 30),
      p('conclusion', 'comments', 'Concluding Comments', 'Review, preview, and announcements', 3),
      p('conclusion', 'song', 'Closing Song', 'Song 156', 4),
      p('conclusion', 'prayer', 'Closing Prayer', 'Prayer assignment', 1),
    ],
  },
  '2026-08-31': {
    weekDate: '2026-08-31',
    weekLabel: 'August 31–September 6, 2026',
    scripture: 'Jeremiah 31',
    sourceUrl: `${WOL_ORIGIN}/en/wol/d/r1/lp-e/202026249`,
    parts: [
      p('opening', 'song', 'Opening Song', 'Song 27', 4),
      p('opening', 'prayer', 'Opening Prayer', 'Prayer assignment', 1),
      p('opening', 'comments', 'Opening Comments', 'Generate anticipation for the program', 1),
      p('treasures', 'talk', '“I Will Make . . . a New Covenant”', 'Jehovah promised to replace the Mosaic Law covenant', 10),
      p('treasures', 'discussion', 'Spiritual Gems', 'Jeremiah 31', 10),
      p('treasures', 'bible-reading', 'Bible Reading', 'Jeremiah 31:1-11', 4, 'th study 12'),
      p('apply', 'student', 'Starting a Conversation', 'House to house — use the direct approach to offer a Bible study', 3, 'lmd lesson 4 point 3'),
      p('apply', 'student', 'Starting a Conversation', 'Informal witnessing — help a distressed classmate', 4, 'lmd lesson 3 point 3'),
      p('apply', 'student', 'Explaining Your Beliefs', 'Why Do Jehovah’s Witnesses Maintain Political Neutrality?', 5, 'th study 14'),
      p('living', 'song', 'Song', 'Song 67', 4),
      p('living', 'discussion', 'Be Adaptable—Use JW.ORG', 'Discussion', 15),
      p('living', 'study', 'Congregation Bible Study', 'wcg chapter 6', 30),
      p('conclusion', 'comments', 'Concluding Comments', 'Review, preview, and announcements', 3),
      p('conclusion', 'song', 'Closing Song', 'Song 132', 4),
      p('conclusion', 'prayer', 'Closing Prayer', 'Prayer assignment', 1),
    ],
  },
}

for (const week of generatedWeeks as unknown as WorkbookWeek[]) {
  officialWeeks[week.weekDate] = week
}

function p(
  section: SectionId,
  kind: PartKind,
  title: string,
  subtitle: string,
  minutes: number,
  counselPoint?: string,
): WorkbookPart {
  return { section, kind, title, subtitle, minutes, counselPoint }
}

function cleanText(value: string) {
  return value.replace(/[\uE000-\uF8FF]/g, '').replace(/\s+/g, ' ').trim()
}

function titleCaseWeek(value: string) {
  return value
    .toLocaleLowerCase('en-US')
    .replace(/(^|[\s–-])([a-z])/g, (_match, prefix: string, letter: string) => `${prefix}${letter.toUpperCase()}`)
}

function getMonday(value: string | Date) {
  const date = typeof value === 'string' ? new Date(`${value}T12:00:00`) : new Date(value)
  const day = date.getDay()
  date.setDate(date.getDate() - ((day + 6) % 7))
  return date
}

function isoDate(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export function normalizeWeekDate(value: string | Date) {
  return isoDate(getMonday(value))
}

export function addWeeks(value: string, amount: number) {
  const date = getMonday(value)
  date.setDate(date.getDate() + amount * 7)
  return isoDate(date)
}

export function formatWeekLabel(value: string) {
  const start = getMonday(value)
  const end = new Date(start)
  end.setDate(start.getDate() + 6)
  const startMonth = start.toLocaleDateString('en-US', { month: 'long' })
  const endMonth = end.toLocaleDateString('en-US', { month: 'long' })
  const separator = startMonth === endMonth ? `${startMonth} ${start.getDate()}-${end.getDate()}` : `${startMonth} ${start.getDate()}–${endMonth} ${end.getDate()}`
  return `${separator}, ${end.getFullYear()}`
}

function getIsoWeek(value: string) {
  const date = getMonday(value)
  const utc = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
  utc.setUTCDate(utc.getUTCDate() + 3)
  const isoYear = utc.getUTCFullYear()
  const firstThursday = new Date(Date.UTC(isoYear, 0, 4))
  const week = 1 + Math.round((utc.getTime() - firstThursday.getTime()) / 604800000)
  return { year: isoYear, week }
}

function kindFor(title: string, section: SectionId): PartKind {
  const lower = title.toLocaleLowerCase('en-US')
  if (lower.includes('bible reading')) return 'bible-reading'
  if (lower.includes('congregation bible study')) return 'study'
  if (lower.includes('spiritual gems')) return 'discussion'
  if (section === 'apply') return lower === 'talk' ? 'student' : 'student'
  if (lower.includes('discussion')) return 'discussion'
  return 'talk'
}

function sectionFromHeading(text: string): SectionId | undefined {
  if (text.includes('TREASURES FROM GOD')) return 'treasures'
  if (text.includes('APPLY YOURSELF')) return 'apply'
  if (text.includes('LIVING AS CHRISTIANS')) return 'living'
  return undefined
}

function parseWorkbookArticle(document: Document, weekDate: string, sourceUrl: string): WorkbookWeek {
  const article = document.querySelector('article')
  if (!article) throw new Error('The official workbook article could not be read.')
  const nodes = Array.from(article.querySelectorAll('h1, h2, h3, p'))
  const h1 = nodes.find((node) => node.tagName === 'H1')
  const headingWeek = h1 ? titleCaseWeek(cleanText(h1.textContent ?? '')) : ''
  const weekLabel = headingWeek
    ? /\b\d{4}\b/.test(headingWeek) ? headingWeek : `${headingWeek}, ${weekDate.slice(0, 4)}`
    : formatWeekLabel(weekDate)
  let scripture = ''
  let section: SectionId = 'opening'
  const parts: WorkbookPart[] = []

  const addOpening = (heading: string) => {
    const song = heading.match(/Song\s+(\d+)/i)?.[1]
    parts.push(p('opening', 'song', 'Opening Song', song ? `Song ${song}` : 'Song', 4))
    parts.push(p('opening', 'prayer', 'Opening Prayer', 'Prayer assignment', 1))
    parts.push(p('opening', 'comments', 'Opening Comments', 'Generate anticipation for the program', 1))
  }

  const addConclusion = (heading: string) => {
    const song = heading.match(/Song\s+(\d+)/i)?.[1]
    parts.push(p('conclusion', 'comments', 'Concluding Comments', 'Review, preview, and announcements', 3))
    parts.push(p('conclusion', 'song', 'Closing Song', song ? `Song ${song}` : 'Song', 4))
    parts.push(p('conclusion', 'prayer', 'Closing Prayer', 'Prayer assignment', 1))
  }

  nodes.forEach((node, index) => {
    const text = cleanText(node.textContent ?? '')
    if (!text) return
    if (node.tagName === 'H2') {
      const matchedSection = sectionFromHeading(text)
      if (matchedSection) section = matchedSection
      else if (!scripture) scripture = titleCaseWeek(text)
      return
    }
    if (node.tagName !== 'H3') return
    if (/Opening Comments/i.test(text) && /Song/i.test(text)) {
      addOpening(text)
      return
    }
    if (/Concluding Comments/i.test(text)) {
      addConclusion(text)
      return
    }
    if (section === 'living' && /^Song\s+\d+/i.test(text)) {
      parts.push(p('living', 'song', 'Song', text.match(/Song\s+\d+/i)?.[0] ?? text, 4))
      return
    }

    const paragraphs: string[] = []
    for (let next = index + 1; next < nodes.length && nodes[next].tagName === 'P'; next += 1) {
      paragraphs.push(cleanText(nodes[next].textContent ?? ''))
    }
    const combined = paragraphs.join(' ')
    const minutes = Number(combined.match(/\((\d+)\s+min\.\)/i)?.[1] ?? 0)
    if (!minutes) return
    const title = text.replace(/^\d+\.\s*/, '')
    const counsel = combined.match(/\((th study\s+\d+|lmd lesson\s+\d+ point\s+\d+)\)/i)?.[1]
    const details = paragraphs
      .map((paragraph) => paragraph.replace(/^\(\d+\s+min\.\)\s*/i, '').replace(/\s*\((?:th study\s+\d+|lmd lesson\s+\d+ point\s+\d+)\)\s*$/i, '').trim())
      .find(Boolean)
    const subtitle = title === 'Spiritual Gems'
      ? scripture
      : details || (title === 'Local Needs' ? 'Congregation application' : section === 'treasures' ? 'Treasures part' : 'Workbook assignment')
    parts.push(p(section, kindFor(title, section), title, subtitle.slice(0, 260), minutes, counsel))
  })

  if (parts.length < 10 || !scripture) throw new Error('The official workbook page did not contain a complete meeting schedule.')
  return { weekDate, weekLabel, scripture, sourceUrl, parts }
}

async function fetchOfficialWeek(weekDate: string): Promise<WorkbookWeek> {
  const { year, week } = getIsoWeek(weekDate)
  const meetingUrl = `${WOL_ORIGIN}/en/wol/meetings/r1/lp-e/${year}/${week}`
  const meetingResponse = await fetch(meetingUrl)
  if (!meetingResponse.ok) throw new Error(`WOL returned ${meetingResponse.status} while finding that week.`)
  const meetingDocument = new DOMParser().parseFromString(await meetingResponse.text(), 'text/html')
  const workbookLink = Array.from(meetingDocument.querySelectorAll<HTMLAnchorElement>('a[href*="/wol/d/r1/lp-e/"]'))
    .find((link) => /Life and Ministry Meeting Workbook/i.test(link.textContent ?? ''))
  if (!workbookLink) throw new Error('No Life and Ministry workbook was found for that week.')
  const sourceUrl = new URL(workbookLink.getAttribute('href') ?? '', WOL_ORIGIN).href
  const workbookResponse = await fetch(sourceUrl)
  if (!workbookResponse.ok) throw new Error(`WOL returned ${workbookResponse.status} while loading the workbook.`)
  const workbookDocument = new DOMParser().parseFromString(await workbookResponse.text(), 'text/html')
  return parseWorkbookArticle(workbookDocument, weekDate, sourceUrl)
}

export async function loadWorkbookWeek(value: string, refresh = false): Promise<WorkbookWeek> {
  const weekDate = normalizeWeekDate(value)
  if (!refresh && officialWeeks[weekDate]) return structuredClone(officialWeeks[weekDate])
  try {
    return await fetchOfficialWeek(weekDate)
  } catch (error) {
    if (officialWeeks[weekDate]) return structuredClone(officialWeeks[weekDate])
    const detail = error instanceof Error ? error.message : 'WOL could not be reached.'
    throw new Error(`The official schedule for ${formatWeekLabel(weekDate)} is not available yet. ${detail}`)
  }
}

function slug(value: string) {
  return value.toLocaleLowerCase('en-US').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export function meetingFromWorkbook(week: WorkbookWeek, participants: string[]): MeetingDocument {
  const seen = new Map<string, number>()
  const parts: MeetingPart[] = week.parts.map((template) => {
    const base = slug(`${template.section}-${template.title}`)
    const sequence = (seen.get(base) ?? 0) + 1
    seen.set(base, sequence)
    return {
      id: sequence === 1 ? base : `${base}-${sequence}`,
      section: template.section,
      kind: template.kind,
      title: template.title,
      subtitle: template.subtitle,
      durationSec: template.minutes * 60,
      elapsedSec: 0,
      timerStatus: 'idle',
      participants: [],
      signNotes: '',
      counselPoint: template.counselPoint ?? 'None assigned',
      commendationNotes: '',
      counselNotes: '',
      chairmanNotes: '',
      completed: false,
    }
  })
  return {
    id: week.weekDate,
    isSample: false,
    weekDate: week.weekDate,
    weekLabel: week.weekLabel,
    scripture: week.scripture,
    sourceUrl: week.sourceUrl,
    sourceStatus: 'official',
    currentPartId: parts[0]?.id ?? '',
    participants,
    parts,
    updatedAt: new Date().toISOString(),
  }
}
