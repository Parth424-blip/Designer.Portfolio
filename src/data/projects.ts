export type ParagraphBlock = { type: 'paragraph'; text: string }
export type ListBlock = { type: 'list'; title?: string; items: string[] }
export type StatsBlock = {
  type: 'stats'
  items: { value: string; label: string }[]
}
export type CardsBlock = {
  type: 'cards'
  items: { title: string; text: string }[]
}
export type QuotesBlock = {
  type: 'quotes'
  items: { quote: string; label: string; href: string }[]
}
export type CompareBlock = {
  type: 'compare'
  items: {
    title: string
    subtitle?: string
    points: string[]
    note?: string
  }[]
}
export type DecisionBlock = {
  type: 'decision'
  number: string
  title: string
  text: string
  image: string
  alt: string
}
export type GalleryBlock = {
  type: 'gallery'
  images: { src: string; alt: string }[]
}
export type CalloutBlock = { type: 'callout'; title: string; text: string }
export type ReferencesBlock = {
  type: 'references'
  items: { title: string; description: string; linkText: string; href: string }[]
}
export type DetailBlock =
  | ParagraphBlock
  | ListBlock
  | StatsBlock
  | CardsBlock
  | QuotesBlock
  | CompareBlock
  | DecisionBlock
  | GalleryBlock
  | CalloutBlock
  | ReferencesBlock

export type ProjectSection = {
  number: string
  title: string
  intro?: string
  blocks: DetailBlock[]
}

export type Project = {
  slug: string
  title: string
  cardTitle: string
  summary: string
  categories: string[]
  eyebrow: string
  headline: string
  overview: string
  role: string
  type: string
  timeline: string
  tools: string
  cover: string
  cardCover: string
  prototype: string
  sections: ProjectSection[]
}

const image = (name: string) => `/images/${name}`
const careEaseImages = [
  'OwNk38H3R0k1UyOdcVyjBmwIZY.png',
  'QctJ680G2B2mWhXkEXXOueqH5g.png',
  'LZmsxwyBecQnieAQRa568A0.png',
  'wc8W9qVE01tcpNPGssSrWhngGgE.png',
  'qwqlQYKN6pYR7u5heZcTGCKxBk.png',
  'kPIAqDssgl5uFPNkuvlFTbOhr0g.png',
  'WxJoCO1WFemevA7l4VZDpJPN7kE.png',
  'E8m10yq6ZeXzyw6P83OVVAjBLo.png',
  'NXcJI15oc1mXJOgUhnl8bNh0v78.png',
  'XbE9UQGWftCz5T10DsQUxmb1eA.png',
  'nay3wzTk6el8uhqZuOTpSR8fk.png',
  'F5UiaVLRAlsiHSrk83HiIDP3s.png',
  '8bTWtuqojoTszViMd0EF66T7ag.png',
  'fMc5Ki4AZ34RmanBpkADjBm5s.png',
  'Asony1CA4Uu9UAG8HYf9rBKxoY.png',
  'vsFWcBdvXLiLFlaNxk95tvUyQc.png',
  'Cyl9oi5qn9o1o8jwOqc70HE5yg.png',
]
const workoutImages = [
  'clkmmtQyQ0SZ3e3OwbjdKPIqtQ.png',
  '1OhRXxa6iraS1jxdzrBYHeQnJg.png',
  '3MYdsCnOpuRukkyu8T4G91SWEI.png',
  'lLk1wGS0K12rJHPELgFcCao1j9I.png',
  '89Q1SbDh9VKXAMa9u0EMx9mAoZ0.png',
  'VZ9QjWnASDW5B7gABMu9Zoe3I.png',
  'HCddpB75y6DqSHbLo3GINPrYuio.png',
  'FWjbvkmE8WwrmgHYYeKlAV4y2Y.png',
  'VtNFFvNWPmXaDmEv5R58Gl0rJ0.png',
  '6ycHAYMEob3dghXqhWK69CxLG0.png',
  'ZkJJsh5xt8l4lzF58fHspHQ0VQ.png',
  'pCmPgztoe3ScxzGhLkdtmOrisU.webp',
  'Psuckh6qukpkHOPxehqQbcCfZsU.webp',
  'AEEjFmHW0jkHI3sDXQf7THOHo.png',
  'bCIK6TuzHlnSN7lwojELD8Dh5w.webp',
  'RTtuoFwP7mvGtTYls9fvDqUqHg.webp',
  'GoM6C2otPOiIov0Y1Ag0ffLPoo.webp',
]

const careEasePhotos = (start: number, end: number) =>
  careEaseImages.slice(start, end).map((src, index) => ({
    src: image(src),
    alt: `CareEase project screen ${start + index + 1}`,
  }))
const workoutPhotos = (start: number, end: number) =>
  workoutImages.slice(start, end).map((src, index) => ({
    src: image(src),
    alt: `Workout Routine Builder project screen ${start + index + 1}`,
  }))

export const projects: Project[] = [
  {
    slug: 'careease',
    title: 'CareEase',
    cardTitle: 'CareEase',
    summary:
      'Designing an accessible video consultation booking experience for older adults.',
    categories: ['Healthcare', 'Product Design', 'Accessibility'],
    eyebrow: 'HEALTHCARE / PRODUCT DESIGN / ACCESSIBILITY',
    headline: 'CareEase — Making digital healthcare easier for older adults.',
    overview:
      'A video consultation booking experience designed around clarity, independence and confidence.',
    role: 'Product Designer',
    type: 'Independent concept',
    timeline: 'December 2026',
    tools: 'Figma and AI assistance',
    cover: image(careEaseImages[0]),
    cardCover: image(careEaseImages[0]),
    prototype:
      'https://www.figma.com/proto/qR9VTqvrdisgAUz2CV9oBg/Untitled?node-id=33-3&viewport=76%2C110%2C0.27&t=3olipSp689Gs8mqw-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=33%3A3&show-proto-sidebar=1&page-id=17%3A3',
    sections: [
      {
        number: '01',
        title: 'The challenge',
        blocks: [
          {
            type: 'paragraph',
            text: 'Booking a video consultation can ask someone to make several unfamiliar decisions at once: which doctor to choose, which appointment is available, what the consultation costs and whether the booking has actually worked. For an older adult with limited digital confidence, uncertainty at any one of these steps can make the whole journey feel harder.',
          },
          {
            type: 'paragraph',
            text: 'CareEase explores how a planned booking experience could make each step understandable, keep important details visible and help people recover from mistakes without starting again.',
          },
        ],
      },
      {
        number: '02',
        title: 'Research and insights',
        blocks: [
          {
            type: 'paragraph',
            text: 'Secondary research revealed that digital literacy, affordability and trust are significant barriers to digital healthcare adoption among older adults.',
          },
          {
            type: 'stats',
            items: [
              { value: '49%', label: 'Reported low digital literacy' },
              { value: '45%', label: 'Reported cost as a barrier' },
              { value: '37%', label: 'Reported a lack of trust' },
            ],
          },
          {
            type: 'callout',
            title: 'Supporting findings',
            text: 'Source: Rafi, BMC Geriatrics (2026). Study of 200 older adults in Aligarh, India, examining AI-enabled healthcare and telemedicine adoption. Findings are not nationally representative.',
          },
          {
            type: 'paragraph',
            text: 'https://link.springer.com/article/10.1186/s12877-025-06872-y.',
          },
        ],
      },
      {
        number: '03',
        title: 'Competitor analysis',
        blocks: [
          {
            type: 'paragraph',
            text: "I explored Practo's instant video consultation journey to understand how existing healthcare platforms approach online consultations. This helped me identify an opportunity to prioritise predictability and user control over immediacy.",
          },
          {
            type: 'compare',
            items: [
              {
                title: 'Practo — Instant consultation',
                points: [
                  'Connects users with an available doctor.',
                  'Prioritises immediate access.',
                  'No appointment selection observed in the explored journey.',
                  'No dedicated booking review observed before payment.',
                ],
                note: "This comparison is limited to Practo's instant consultation journey. Practo also offers scheduled consultations through other routes. The post-payment experience was not evaluated.",
              },
              {
                title: 'CareEase — Planned consultation',
                points: [
                  'Allows users to choose a doctor.',
                  'Provides a dedicated booking review.',
                  'Displays available dates and times.',
                  'Allows corrections before payment.',
                ],
              },
            ],
          },
        ],
      },
      {
        number: '04',
        title: 'Understanding the user',
        blocks: [
          {
            type: 'paragraph',
            text: 'Meera is a hypothetical persona for exploring design assumptions. No participant interviews or supporting research have been supplied; this profile should be refined with evidence before being presented as research-informed.',
          },
          {
            type: 'callout',
            title: 'Meera',
            text: 'Meera owns a smartphone and wants to arrange healthcare consultations independently but lacks confidence when navigating unfamiliar digital services.',
          },
          {
            type: 'list',
            title: 'Goals',
            items: [
              'Find a suitable doctor.',
              'Choose a convenient appointment.',
              'Understand the consultation fee.',
              'Receive clear booking confirmation.',
            ],
          },
          {
            type: 'list',
            title: 'Potential frustrations',
            items: [
              'Confusing navigation and medical terminology.',
              'Uncertainty about payments.',
              'Fear of making incorrect selections.',
              'Dependence on others for assistance.',
            ],
          },
          {
            type: 'callout',
            title: 'Problem statement',
            text: 'Older adults with limited digital confidence may struggle to book video consultations independently due to unfamiliar navigation, unclear information and uncertainty throughout the booking journey.',
          },
          {
            type: 'callout',
            title: 'How might we?',
            text: 'Help older adults independently book video consultations while reducing uncertainty, preventing mistakes and maintaining control over their decisions.',
          },
        ],
      },
      {
        number: '05',
        title: 'From idea to interface',
        blocks: [
          {
            type: 'paragraph',
            text: 'I explored the booking journey through paper wireframes before developing the high-fidelity interface in Figma. This allowed me to prioritise information hierarchy, navigation and booking functionality before committing to visual design.',
          },
          { type: 'gallery', images: careEasePhotos(1, 2) },
        ],
      },
      {
        number: '06',
        title: 'Key design decisions',
        intro:
          'Five design decisions shaped CareEase, with the aim of reducing uncertainty, simplifying interactions and helping older adults retain control throughout the booking journey.',
        blocks: [
          {
            type: 'decision',
            number: 'DECISION 01',
            title: 'Accessibility beyond larger buttons',
            text: 'Larger buttons alone do not make an interface accessible. I prioritised clear information hierarchy, readable typography, familiar navigation and descriptive action labels to make the booking process easier to understand, not just easier to tap.',
            image: image(careEaseImages[2]),
            alt: 'CareEase accessibility design screens',
          },
          {
            type: 'decision',
            number: 'DECISION 02',
            title: 'Doctor selection',
            text: 'Rather than automatically assigning a doctor, I wanted users to have control over whom they consult. Doctor photographs, names and specialities were given visual prominence, while experience, ratings and consultation fees provided supporting information. Recently viewed doctors were also made accessible from the home screen to encourage recognition rather than recall.',
            image: image(careEaseImages[3]),
            alt: 'CareEase doctor selection screen',
          },
          {
            type: 'decision',
            number: 'DECISION 03',
            title: 'Availability-first scheduling',
            text: 'I initially considered a traditional calendar-based approach but opted to display available dates and time slots directly. This reduces the need to navigate through dates without knowing whether appointments are available. A dedicated selection summary reinforces the chosen appointment before the user proceeds.',
            image: image(careEaseImages[4]),
            alt: 'CareEase appointment scheduling screen',
          },
          {
            type: 'decision',
            number: 'DECISION 04',
            title: 'Preventing mistakes before payment',
            text: 'I introduced a dedicated booking review screen where users can verify their doctor, appointment date, time and total consultation fee. Instead of forcing users to restart the booking journey when something is incorrect, contextual change options allow them to revisit their selections before committing to payment.',
            image: image(careEaseImages[5]),
            alt: 'CareEase booking review and edit screens',
          },
          {
            type: 'decision',
            number: 'DECISION 05',
            title: 'Handling payment uncertainty and failure',
            text: 'A failed payment and an unverified payment require different actions. I designed separate processing, pending and failed payment states to communicate what is happening and guide users towards an appropriate next step. The pending state discourages duplicate payments, while the failed state offers a clear recovery path.',
            image: image(careEaseImages[6]),
            alt: 'CareEase payment recovery screens',
          },
        ],
      },
      {
        number: '07',
        title: 'Design system',
        blocks: [
          {
            type: 'paragraph',
            text: 'CareEase uses a consistent visual system built around readability, clarity and predictable interactions. A restrained colour palette, structured typography and reusable components establish a cohesive experience across the consultation booking journey.',
          },
          { type: 'gallery', images: careEasePhotos(7, 10) },
        ],
      },
      {
        number: '08',
        title: 'Final solution',
        blocks: [
          {
            type: 'paragraph',
            text: 'The final high-fidelity prototype brings together doctor discovery, appointment scheduling, booking review, payment and confirmation into a guided experience. Each screen prioritises the information and actions relevant to that stage, with opportunities to correct mistakes and recover from payment issues.',
          },
          { type: 'gallery', images: careEasePhotos(10, 17) },
        ],
      },
      {
        number: '09',
        title: 'Reflection',
        blocks: [
          {
            type: 'callout',
            title: 'Evaluation',
            text: 'No validation results are claimed. A future evaluation should examine whether older adults can choose a doctor, book an appointment, correct details and recover from an interrupted payment without assistance.',
          },
          {
            type: 'callout',
            title: 'Limitations',
            text: 'I reviewed the interactive prototype to check navigation, appointment selection, booking consistency and payment recovery paths. This was a prototype walkthrough rather than formal usability testing.',
          },
          {
            type: 'callout',
            title: 'Learnings',
            text: 'This project taught me that designing for older adults requires more than larger buttons and readable text. Reducing uncertainty, preventing mistakes and giving users control over their decisions are equally important considerations.',
          },
          {
            type: 'callout',
            title: 'Next steps',
            text: 'Conduct task-based usability testing with older adults, evaluate their ability to complete bookings independently, identify accessibility barriers and refine the interface based on observed difficulties.',
          },
        ],
      },
      {
        number: '10',
        title: 'Research references',
        blocks: [
          {
            type: 'references',
            items: [
              {
                title: '1. Rafi, S. (2026) — BMC Geriatrics',
                description:
                  'Artificial intelligence and telemedicine in elderly healthcare: A mixed-methods study — Digital literacy, affordability and trust barriers among older adults.',
                linkText: 'Springer Nature Link',
                href: 'https://link.springer.com/article/10.1186/s12877-025-06872-y?utm_source=chatgpt.com',
              },
              {
                title: '2. Arora et al. (2024) — Cureus',
                description:
                  'Challenges, Barriers, and Facilitators in Telemedicine Implementation in India: A Scoping Review — Challenges surrounding telemedicine adoption in India.',
                linkText: 'pubmed.ncbi.nlm.nih.gov',
                href: 'https://pubmed.ncbi.nlm.nih.gov/39310647/?utm_source=chatgpt.com',
              },
              {
                title: '3. Lexie Kane (2019) — Nielsen Norman Group',
                description:
                  'Usability for Older Adults: Challenges and Changes — Usability considerations when designing for older adults.',
                linkText: 'NN/G',
                href: 'https://www.nngroup.com/articles/usability-for-senior-citizens/?utm_source=chatgpt.com',
              },
              {
                title: '4. Practo — Competitor reference',
                description:
                  'Online consultation FAQs — Reference for the instant consultation booking model.',
                linkText: 'Online consultation FAQs',
                href: 'https://help.practo.com/practo-consult/faqs-for-practo-consult-patients/?utm_source=chatgpt.com',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'workout-routine-builder',
    title: 'Workout Routine Builder',
    cardTitle: 'Workout Routine Builder',
    summary:
      'Helping beginner gym-goers build and customize workout routines with confidence.',
    categories: ['Fitness', 'Product Design', 'Interaction Design'],
    eyebrow: 'FITNESS / PRODUCT DESIGN / UI/UX',
    headline: 'Workout Routine Builder — Helping beginners train with confidence.',
    overview:
      'A guided routine-building experience that helps beginner gym-goers create and customize workouts based on their goals and circumstances.',
    role: 'Product Designer',
    type: 'Independent concept',
    timeline: 'December 2026',
    tools: 'Figma and Tokens Studio',
    cover: image(workoutImages[0]),
    cardCover: image('zwZmn8zX9wVO3UxjXc6Zg63V5pg.png'),
    prototype:
      'https://www.figma.com/proto/fyzfAEzW0rnSspnwsc6fGB/Untitled?node-id=71-290&p=f&viewport=358%2C345%2C0.32&t=L31RYNw6PLQRFqlP-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=71%3A244&page-id=1%3A2',
    sections: [
      {
        number: '01',
        title: 'The challenge',
        blocks: [
          {
            type: 'paragraph',
            text: 'Starting a fitness journey involves several unfamiliar decisions, from choosing a workout split and determining training frequency to selecting exercises and structuring sets and repetitions. For beginners with limited training knowledge, these decisions can create uncertainty about whether their routine is appropriate.',
          },
          {
            type: 'paragraph',
            text: 'This project explores how a guided routine-building experience can simplify these decisions while giving users the flexibility to customize their workouts based on their goals, experience and available equipment.',
          },
        ],
      },
      {
        number: '02',
        title: 'Research and insights',
        blocks: [
          {
            type: 'paragraph',
            text: 'Secondary research across online fitness communities highlighted uncertainty among beginner gym-goers when creating workout routines. Beginners sought guidance on selecting exercises, structuring their training week and determining whether their routines aligned with their fitness goals.',
          },
          {
            type: 'cards',
            items: [
              {
                title: 'Lack of direction',
                text: 'Beginners struggle to decide which exercises to perform and how to structure their training week.',
              },
              {
                title: 'External guidance',
                text: 'Beginners may rely on friends, online recommendations and existing workout routines.',
              },
              {
                title: 'Lack of confidence',
                text: 'Beginners seek reassurance that their chosen routine is appropriate for their goals.',
              },
            ],
          },
          {
            type: 'callout',
            title: 'Supporting findings',
            text: 'Public discussions in beginner fitness communities illustrated difficulties with exercise selection, workout structure and routine validation. These qualitative observations informed the direction of the project but are not statistically representative of all beginner gym-goers.',
          },
          {
            type: 'quotes',
            items: [
              {
                quote: "“I don't know what parts of my body to work out.”",
                label: 'r/beginnerfitness — Read discussion ↗',
                href: 'https://www.reddit.com/r/beginnerfitness/comments/1msb1wi',
              },
              {
                quote: '“I pretty much copied my friends routine.”',
                label: 'r/beginnerfitness — Read discussion ↗',
                href: 'https://www.reddit.com/r/beginnerfitness/comments/1wf8d78?utm_source=chatgpt.com',
              },
              {
                quote: '“Could someone please review my workout plan?”',
                label: 'r/Fitness_India — Read discussion ↗',
                href: 'https://www.reddit.com/r/Fitness_India/comments/1lmf185',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'Source: Public community discussions, secondary qualitative research.',
          },
        ],
      },
      {
        number: '03',
        title: 'Competitor analysis',
        blocks: [
          {
            type: 'paragraph',
            text: 'I explored the routine-building experiences of Fitbod and Hevy to understand how existing fitness applications guide users through workout planning, personalization and exercise selection. The analysis helped identify useful interaction patterns and opportunities to simplify the experience for beginners.',
          },
          {
            type: 'compare',
            items: [
              {
                title: 'Fitbod',
                subtitle: 'Personalized workout planning',
                points: [
                  '• Conversational onboarding experience.',
                  '• Detailed equipment customization.',
                  '• Recommends workout splits based on preferences.',
                  '• Presents a weekly training plan before the subscription screen.',
                ],
                note: 'Both applications demonstrated the value of guided personalization. This project explores how clear recommendations, beginner-friendly explanations and flexible customization can simplify routine building.',
              },
              {
                title: 'Hevy',
                subtitle: 'Guided and manual routine building',
                points: [
                  '• Structured onboarding questionnaire.',
                  '• Personalization based on goals and equipment.',
                  '• Recommended workout frequency.',
                  '• Personalized trainer guidance requires Pro, while manual routine building remains accessible.',
                ],
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'The analysis was limited to experiences accessible without purchasing a subscription.',
          },
        ],
      },
      {
        number: '04',
        title: 'Understanding the user',
        blocks: [
          {
            type: 'paragraph',
            text: 'The project focuses on individuals who are new to the gym and have limited experience creating structured workout routines independently. Their needs informed the design direction and helped prioritize guidance, clarity and user control.',
          },
          {
            type: 'callout',
            title: 'Beginner gym-goers',
            text: 'Individuals looking to establish their first structured workout routine.',
          },
          {
            type: 'list',
            title: 'Goals',
            items: [
              '• Build a structured routine.',
              '• Train with greater confidence.',
              '• Find a routine that fits their schedule.',
            ],
          },
          {
            type: 'list',
            title: 'Pain points',
            items: [
              '• Limited knowledge of workout splits.',
              '• Uncertainty about exercise selection.',
              '• Difficulty evaluating a routine.',
            ],
          },
          {
            type: 'callout',
            title: 'Problem statement',
            text: 'Beginner gym-goers with limited training knowledge may struggle to create structured workout routines independently. Uncertainty around workout splits, exercise selection, training frequency, sets and repetitions can reduce their confidence in the routines they follow.',
          },
          {
            type: 'callout',
            title: 'How might we?',
            text: 'How might we help beginner gym-goers confidently create and customize workout routines based on their goals and circumstances?',
          },
        ],
      },
      {
        number: '05',
        title: 'From idea to interface',
        blocks: [
          {
            type: 'paragraph',
            text: 'I mapped the routine-building journey and explored different interaction patterns through paper wireframes before developing the high-fidelity interface in Figma. This helped me prioritize guided decision-making, information hierarchy and workout customization before committing to the visual design.',
          },
          { type: 'gallery', images: workoutPhotos(1, 2) },
        ],
      },
      {
        number: '06',
        title: 'Key design decisions',
        intro:
          'Five design decisions shaped the Workout Routine Builder, focusing on reducing uncertainty, simplifying workout planning and giving beginners control over their routines without overwhelming them.',
        blocks: [
          {
            type: 'decision',
            number: 'DECISION 01',
            title: 'Guided personalization over manual planning',
            text: 'Rather than expecting beginners to build a workout routine from scratch, I designed a step-by-step questionnaire that collects their fitness goals, training experience, availability and equipment preferences. Breaking the process into manageable decisions is intended to reduce cognitive load and provide a more approachable starting point.',
            image: image(workoutImages[2]),
            alt: 'Workout Routine Builder guided onboarding screens',
          },
          {
            type: 'decision',
            number: 'DECISION 02',
            title: 'Informed workout split selection',
            text: "Instead of automatically assigning a workout split, I designed a recommendation system based on the user's selected training frequency. Each suggested split includes a concise explanation and a visual representation of how workouts are distributed. Highlighting a recommended option provides beginners with guidance while preserving their ability to choose an alternative.",
            image: image(workoutImages[3]),
            alt: 'Workout Routine Builder workout split selection',
          },
          {
            type: 'decision',
            number: 'DECISION 03',
            title: 'Progressive disclosure through expandable workouts',
            text: 'Instead of displaying every exercise across the entire week simultaneously, I organized the routine into expandable daily workout cards. Users can review their training schedule at a glance and reveal exercise details when needed. Only one workout remains expanded at a time, helping maintain a focused and manageable interface.',
            image: image(workoutImages[4]),
            alt: 'Workout Routine Builder weekly routine screen',
          },
          {
            type: 'decision',
            number: 'DECISION 04',
            title: 'Contextual customization through bottom sheets',
            text: 'I chose a bottom sheet for exercise customization rather than introducing a separate screen for minor adjustments. Users can modify sets and repetitions while retaining the context of their weekly routine. Dedicated save and dismissal controls provide a clear way to complete or exit the editing process.',
            image: image(workoutImages[5]),
            alt: 'Workout Routine Builder exercise customization screens',
          },
          {
            type: 'decision',
            number: 'DECISION 05',
            title: 'Dedicated exercise replacement and addition',
            text: "Unlike simple adjustments to sets and repetitions, exercise replacement and addition require browsing and comparing alternatives. I designed dedicated screens with search, muscle-group filters and equipment filters. Separating these interactions from the routine overview keeps the main interface focused while preserving users' control over their workouts.",
            image: image(workoutImages[6]),
            alt: 'Workout Routine Builder exercise replacement screens',
          },
        ],
      },
      {
        number: '07',
        title: 'Design system',
        blocks: [
          {
            type: 'paragraph',
            text: 'The visual system follows a warm minimalist direction, combining neutral colours with terracotta accents to create a calm and approachable training experience. A structured typography scale, semantic colour tokens and reusable components establish consistency throughout the routine-building journey.',
          },
          { type: 'gallery', images: workoutPhotos(7, 10) },
        ],
      },
      {
        number: '08',
        title: 'Final solution',
        blocks: [
          {
            type: 'paragraph',
            text: 'The final high-fidelity screens bring together guided personalization, workout split recommendations, weekly routine planning and exercise customization. The experience balances structured guidance with flexibility, allowing beginners to review, modify and save their routines without having to build everything from scratch.',
          },
          { type: 'gallery', images: workoutPhotos(10, 17) },
        ],
      },
      {
        number: '09',
        title: 'Reflection',
        blocks: [
          {
            type: 'callout',
            title: 'Evaluation',
            text: 'The interactive prototype was reviewed to check navigation, routine creation, exercise customization and consistency across different interface states. Formal usability testing has not yet been conducted.',
          },
          {
            type: 'callout',
            title: 'Limitations',
            text: 'The project relies on secondary research and design assumptions rather than direct user interviews. The prototype demonstrates a representative routine-building journey rather than a fully functional workout recommendation system.',
          },
          {
            type: 'callout',
            title: 'Learnings',
            text: 'This project reinforced the importance of balancing personalization with simplicity. Providing guided recommendations while preserving user control can make complex decision-making more approachable. I also explored progressive disclosure, contextual editing and reusable interaction patterns to manage interface complexity.',
          },
          {
            type: 'list',
            title: 'Next steps',
            items: [
              'Conduct task-based usability testing with beginner gym-goers.',
              '2.Evaluate whether users understand workout split recommendations.',
              '3.Test exercise replacement and routine customization.',
              '4.Validate workout recommendation logic with fitness professionals.',
              '5.Refine the experience based on observed difficulties.',
            ],
          },
        ],
      },
    ],
  },
]
