import type { MeetingDocument, MeetingPart, PartKind, SectionId } from './types'

export const sectionMeta: Record<SectionId, { label: string; shortLabel: string }> = {
  opening: { label: 'Opening', shortLabel: 'Opening' },
  treasures: { label: "Treasures From God's Word", shortLabel: 'Treasures' },
  apply: { label: 'Apply Yourself to the Field Ministry', shortLabel: 'Apply Yourself' },
  living: { label: 'Living as Christians', shortLabel: 'Living' },
  conclusion: { label: 'Conclusion', shortLabel: 'Conclusion' },
}

export const sectionOrder: SectionId[] = ['opening', 'treasures', 'apply', 'living', 'conclusion']

export const counselPoints = [
  'None assigned',
  'Study 1 - Effective Introduction',
  'Study 3 - Use of Questions',
  'Study 5 - Accurate Reading',
  'Study 7 - Accurate and Convincing',
  'Lesson 1, point 4 - Natural conversation',
  'Lesson 9, point 3 - Follow-up interest',
  'Lesson 11, point 4 - Help the student progress',
]

function part(
  id: string,
  section: SectionId,
  kind: PartKind,
  title: string,
  subtitle: string,
  minutes: number,
  extras: Partial<MeetingPart> = {},
): MeetingPart {
  return {
    id,
    section,
    kind,
    title,
    subtitle,
    durationSec: minutes * 60,
    elapsedSec: 0,
    timerStatus: 'idle',
    participants: [],
    signNotes: '',
    counselPoint: 'None assigned',
    commendationNotes: '',
    counselNotes: '',
    chairmanNotes: '',
    completed: false,
    ...extras,
  }
}

export const defaultMeeting: MeetingDocument = {
  id: 'primary',
  isSample: true,
  weekLabel: 'August 17-23, 2026',
  weekDate: '2026-08-17',
  scripture: 'Jeremiah 26-28',
  currentPartId: 'bible-reading',
  participants: ['Micah Stone', 'Levi Brooks', 'Jonah Reed', 'Caleb Foster', 'Ethan Cole', 'Noah Bennett'],
  updatedAt: new Date().toISOString(),
  parts: [
    part('opening-song', 'opening', 'song', 'Opening Song', 'Song 77', 4),
    part('opening-prayer', 'opening', 'prayer', 'Opening Prayer', 'Prayer assignment', 1, {
      participants: ['Levi Brooks'],
    }),
    part('opening-comments', 'opening', 'comments', 'Opening Comments', 'Generate anticipation for the program', 1, {
      chairmanNotes: 'Highlight the value of discerning whether direction is trustworthy. Preview the practical ministry section.',
    }),
    part('treasures-talk', 'treasures', 'talk', 'Do Not Be Fooled by False Prophets', 'Treasures talk', 10, {
      participants: ['Caleb Foster'],
      signNotes: 'FALSE PROPHET: establish PROPHET, then FALSE / MISLEAD. Keep the contrast between Jeremiah and the false prophets spatially clear.',
    }),
    part('spiritual-gems', 'treasures', 'discussion', 'Spiritual Gems', 'Jeremiah 26-28', 10, {
      participants: ['Jonah Reed'],
    }),
    part('bible-reading', 'treasures', 'bible-reading', 'Bible Reading', 'Jeremiah 28:5-17', 4, {
      participants: ['Micah Stone'],
      signNotes: 'JEREMIAH book. Chapters 28, verses 5-17. Establish Jeremiah and Hananiah in separate signing spaces before the dialogue.',
      counselPoint: 'Study 5 - Accurate Reading',
      commendationNotes: 'Warm facial expression and clear role shifts. The quoted dialogue was easy to follow.',
      counselNotes: 'Watch the transition at verse 10. Hold the signing space for Hananiah before returning to Jeremiah.',
    }),
    part('starting-conversation', 'apply', 'student', 'Starting a Conversation', 'Public witnessing', 3, {
      participants: ['Ethan Cole', 'Noah Bennett'],
      counselPoint: 'Lesson 1, point 4 - Natural conversation',
    }),
    part('following-up', 'apply', 'student', 'Following Up', 'House to house', 4, {
      participants: ['Levi Brooks', 'Micah Stone'],
      counselPoint: 'Lesson 9, point 3 - Follow-up interest',
    }),
    part('making-disciples', 'apply', 'student', 'Making Disciples', 'Bible study demonstration', 5, {
      participants: ['Jonah Reed', 'Caleb Foster'],
      counselPoint: 'Lesson 11, point 4 - Help the student progress',
    }),
    part('middle-song', 'living', 'song', 'Song', 'Song 16', 4),
    part('local-needs', 'living', 'talk', 'Local Needs', 'Congregation application', 15, {
      participants: ['Caleb Foster'],
    }),
    part('congregation-study', 'living', 'study', 'Congregation Bible Study', 'wcg chapter 4', 30, {
      participants: ['Jonah Reed', 'Noah Bennett'],
    }),
    part('closing-comments', 'conclusion', 'comments', 'Concluding Comments', 'Review, preview, and announcements', 3, {
      chairmanNotes: 'Review one helpful point from each section. Preview next week. Include any necessary announcements before the closing song.',
    }),
    part('closing-song', 'conclusion', 'song', 'Closing Song', 'Song 71', 4),
    part('closing-prayer', 'conclusion', 'prayer', 'Closing Prayer', 'Prayer assignment', 1, {
      participants: ['Noah Bennett'],
    }),
  ],
}
