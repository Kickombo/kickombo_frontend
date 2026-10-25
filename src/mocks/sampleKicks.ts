// PLACEHOLDER content until the GraphQL feed exists. User-generated text is
// data, not UI copy, so it lives here and not in the message catalogue.
export interface SampleKick {
  id: string
  author: string
  initial: string
  avatarClass: string
  hoursAgo: number
  content: string
  prediction?: { pick: string; confidence: number }
}

export const SAMPLE_KICKS: SampleKick[] = [
  {
    id: 'sample-1',
    author: 'soccerfan',
    initial: 'S',
    avatarClass: 'bg-soccer-green',
    hoursAgo: 2,
    content:
      'What a game! Manchester United vs Liverpool was absolutely incredible. The tactical changes in the second half completely changed the momentum. #MUNvsLIV #PremierLeague',
  },
  {
    id: 'sample-2',
    author: 'analyst_pro',
    initial: 'A',
    avatarClass: 'bg-soccer-blue',
    hoursAgo: 4,
    content:
      "My prediction for tonight's Champions League match: Real Madrid 2-1 Bayern Munich. The midfield battle will be key. #UCL #RealMadrid #BayernMunich",
    prediction: { pick: 'Real Madrid 2-1 Bayern Munich', confidence: 85 },
  },
]
