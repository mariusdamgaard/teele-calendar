import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Gift, Snowflake } from 'lucide-react'

const poem = [
  [
    'Taani Tibu tries Tinder,',
    'Trawling Tallinn’s tüdrukud,',
    'Then Tuuli taps Tibu twice?',
    'Truly Tinder’s top tüdruk.'
  ],
  [
    'Tons of Tinder talk together,',
    'Topics travelling Tops to Tokyo,',
    'Teasing, texting, talking time,',
    'Tibu tells: “Try tête-à-tête!”'
  ],
  [
    'Tuuli travels, travels, travels,',
    'Taani Tibu tries to trust,',
    'Then Tuuli, though travelling,',
    'Thankfully time to tête-à-tête.'
  ],
  [
    'Together trekking trails through trees,',
    'Tallinn’s tiniest tower, tremendous treat.',
    'Taani treat? Tragically trapped!',
    'Terrific trigger: tête-à-tête two!'
  ],
  [
    'Tuuli taken to town, table time,',
    'Taani treat, this time taken,',
    'Telling truth: Tuuli turns Teele.',
    'Tibu thinks: terrific twist!'
  ],
  [
    'Two days tick, Teele time,',
    'Tracking Tallinn’s twisted treats,',
    'Twisted treats? Tragically tough to track!',
    'Then triumph: tasty treats together.'
  ],
  [
    'Teele, Tibu tackle treetops,',
    'Twilight turns treetops tricky.',
    'Teele terminates, Tibu tackles through,',
    'Then together: tea time!'
  ],
  [
    'Tibu thinks tomorrow tempting?',
    'Teele, Tibu, time together?',
    'Travels, talks, trials, treasures?',
    'Two together, thoroughly thriving?'
  ],
  [
    'Tons to try, tons to talk?',
    'Trips, trails, treats, treasured time?',
    'Teele tells, Tibu trusts?',
    'Tomorrow? Teele. Tibu. Together?'
  ]
]

const calendarDays = {
  4: {
    type: 'image',
    title: 'Danish gingerbread',
    image: `${import.meta.env.BASE_URL}images/day-04-danish-gingerbread.jpg`,
    imageAlt: 'Three Danish gingerbread houses',
    paragraphs: [
      'You’ve tried Estonian gingerbread and Finnish gingerbread.',
      'Now it’s Denmark’s turn. 🇩🇰🎄',
      'So today’s little Christmas challenge is three Danish gingerbread houses.',
      'We can build them, taste them and decide which country wins. ❤️'
    ]
  },

  9: {
    type: 'message',
    title: 'An environmentally friendly present',
    paragraphs: [
      'Good news! Today I’m saving the planet. 🌍😇',
      'I have bravely decided not to buy you yet another useless Christmas present.',
      'Instead, today’s gift is one warm Christmas thought from me. ❤️',
      'You’re welcome. 😂'
    ]
  },

  10: {
    type: 'poem',
    title: 'Tuuli trehvab Taani Tibu'
  },

  17: {
    type: 'image',
    title: 'A sauna evening in Võsu?',
    image: `${import.meta.env.BASE_URL}images/day-17-northern-lights.jpg`,
    imageAlt: 'Northern Lights over the water near Võsu',
    paragraphs: [
      'If I was lucky enough to match with you, maybe I’m lucky enough to make this happen again too. 😄',
      'Sauna, a cold trip outside, and if the sky decides to cooperate, maybe even a Northern Lights show.',
      'Worth a try? ❤️'
    ]
  },

  19: {
    type: 'image',
    title: 'Retro Danish gingerbread',
    image: `${import.meta.env.BASE_URL}images/day-19-retro-gingerbread.jpg`,
    imageAlt: 'Danish gingerbread from childhood',
    paragraphs: [
      'A little more Danish gingerbread. 🇩🇰🎄',
      'This is what gingerbread looked like when I was a kid.',
      'So apparently I’m now old enough for my childhood Christmas treats to be considered retro. 😂'
    ]
  }
}

/*
  Secret links

  KRM = Door 4
  VXQ = Door 9
  TPL = Door 10
  NJF = Door 17
  BWS = Door 19
*/

const secretLinks = {
  KRM: 4,
  VXQ: 9,
  TPL: 10,
  NJF: 17,
  BWS: 19
}

function ChristmasDecorations() {
  return (
    <>
      <div className="door-border" />

      <div className="christmas-garland" aria-hidden="true">
        <div className="garland-branch garland-left" />
        <div className="garland-branch garland-middle" />
        <div className="garland-branch garland-right" />

        <span className="ornament ornament-red-one" />
        <span className="ornament ornament-gold-one" />
        <span className="ornament ornament-red-two" />
        <span className="ornament ornament-gold-two" />
      </div>

      <div className="door-hinges" aria-hidden="true">
        <span className="hinge hinge-one" />
        <span className="hinge hinge-two" />
        <span className="hinge hinge-three" />
      </div>

      <div className="upper-door-panel">
        <div className="christmas-wreath" aria-hidden="true">
          <span className="wreath-berry berry-one" />
          <span className="wreath-berry berry-two" />
          <span className="wreath-berry berry-three" />
          <span className="wreath-berry berry-four" />

          <div className="wreath-bow">
            <span className="bow-left" />
            <span className="bow-centre" />
            <span className="bow-right" />
            <span className="bow-tail bow-tail-left" />
            <span className="bow-tail bow-tail-right" />
          </div>
        </div>

        <p className="calendar-name">
          <span>Teele’s</span>
          <span>Christmas</span>
          <span>Calendar</span>
        </p>
      </div>

      <div className="door-knob" aria-hidden="true">
        <span className="knob-highlight" />
      </div>

      <div className="holly holly-left" aria-hidden="true">
        <span className="holly-leaf leaf-one" />
        <span className="holly-leaf leaf-two" />
        <span className="holly-berry" />
      </div>

      <div className="holly holly-right" aria-hidden="true">
        <span className="holly-leaf leaf-one" />
        <span className="holly-leaf leaf-two" />
        <span className="holly-berry" />
      </div>
    </>
  )
}

function CalendarDoor({ day, onOpen }) {
  return (
    <motion.button
      key={`door-${day}`}
      className="calendar-door"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{
        rotateY: -85,
        opacity: 0,
        transformOrigin: 'left center'
      }}
      transition={{ duration: 0.65 }}
      onClick={onOpen}
      aria-label={`Open door ${day}`}
    >
      <ChristmasDecorations />

      <div className="lower-door-panel">
        <div className="december-heading">
          <span className="heading-line" />
          <span>December</span>
          <span className="heading-line" />
        </div>

        <div className="door-number">
          {day}
        </div>

        <div className="door-stars" aria-hidden="true">
          <span className="star star-one">✦</span>
          <span className="star star-two">✦</span>
          <span className="star star-three">✦</span>
          <span className="star star-four">✦</span>
        </div>

        <Gift className="gift-icon" />

        <p className="tap-text">
          Tap to open
        </p>
      </div>
    </motion.button>
  )
}

function PoemContent() {
  return (
    <div className="poem">
      {poem.map((verse, verseIndex) => (
        <div
          className="verse"
          key={verseIndex}
        >
          {verse.map((line, lineIndex) => (
            <p key={lineIndex}>
              {line}
            </p>
          ))}
        </div>
      ))}
    </div>
  )
}

function StandardContent({ day }) {
  return (
    <div className="day-content">
      {day.image && (
        <figure className="day-image-frame">
          <img
            className="day-image"
            src={day.image}
            alt={day.imageAlt}
          />
        </figure>
      )}

      <div className="day-message">
        {day.paragraphs.map((paragraph, index) => (
          <p key={index}>
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  )
}

function OpenDoorContent({
  dayNumber,
  day,
  onClose
}) {
  return (
    <motion.section
      key={`content-${dayNumber}`}
      className={`poem-card calendar-content-card ${day.type}-card`}
      initial={{
        opacity: 0,
        y: 20,
        scale: 0.98
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1
      }}
      exit={{
        opacity: 0,
        y: 15,
        scale: 0.98
      }}
      transition={{ duration: 0.6 }}
    >
      <header className="poem-header">
        <p className="door-label">
          Door {dayNumber}
        </p>

        <h1>
          {day.title}
        </h1>

        <div className="title-line" />
      </header>

      {day.type === 'poem' ? (
        <PoemContent />
      ) : (
        <StandardContent day={day} />
      )}

      <button
        className="close-button"
        onClick={onClose}
      >
        Close door
      </button>
    </motion.section>
  )
}

function SecretCodeMessage() {
  return (
    <main className="calendar-page">
      <section className="poem-card calendar-content-card">
        <header className="poem-header">
          <p className="door-label">
            Teele’s Christmas Calendar
          </p>

          <h1>
            Nothing to see here... 🎄
          </h1>

          <div className="title-line" />
        </header>

        <div className="day-message">
          <p>
            Nice try. 😄
          </p>

          <p>
            You’ll have to wait for your next Christmas surprise.
          </p>
        </div>
      </section>
    </main>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)

  const params =
    new URLSearchParams(window.location.search)

  const giftCode =
    params
      .get('gift')
      ?.trim()
      .toUpperCase()

  const currentDayNumber =
    secretLinks[giftCode]

  const currentDay =
    calendarDays[currentDayNumber]

  /*
    No valid secret code:
    show the "Nice try" page.
  */

  if (!currentDay) {
    return <SecretCodeMessage />
  }

  return (
    <main className="calendar-page">
      <Snowflake className="snowflake snowflake-one" />
      <Snowflake className="snowflake snowflake-two" />

      <div className="calendar-container">
        <AnimatePresence mode="wait">
          {!open ? (
            <CalendarDoor
              day={currentDayNumber}
              onOpen={() => setOpen(true)}
            />
          ) : (
            <OpenDoorContent
              dayNumber={currentDayNumber}
              day={currentDay}
              onClose={() => setOpen(false)}
            />
          )}
        </AnimatePresence>
      </div>
    </main>
  )
}
