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
    'Terrific trigger: tête-à-tête two?'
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

export default function App() {
  const [open, setOpen] = useState(false)
  const doorNumber = 8

  return (
    <main className="calendar-page">
      <Snowflake className="snowflake snowflake-one" />
      <Snowflake className="snowflake snowflake-two" />

      <div className="calendar-container">
        <AnimatePresence mode="wait">
          {!open ? (
            <motion.button
              key="door"
              className="calendar-door"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{
                rotateY: -85,
                opacity: 0,
                transformOrigin: 'left center'
              }}
              transition={{ duration: 0.65 }}
              onClick={() => setOpen(true)}
            >
              {/* Gold outer and inner door frames */}
              <div className="door-border" />

              {/* Christmas garland at top */}
              <div className="christmas-garland" aria-hidden="true">
                <div className="garland-branch garland-left" />
                <div className="garland-branch garland-middle" />
                <div className="garland-branch garland-right" />

                <span className="ornament ornament-red-one" />
                <span className="ornament ornament-gold-one" />
                <span className="ornament ornament-red-two" />
                <span className="ornament ornament-gold-two" />
              </div>

              {/* Door hinges */}
              <div className="door-hinges" aria-hidden="true">
                <span className="hinge hinge-one" />
                <span className="hinge hinge-two" />
                <span className="hinge hinge-three" />
              </div>

              {/* Upper decorative door panel with wreath */}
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

              {/* Lower door panel */}
              <div className="lower-door-panel">
                <div className="december-heading">
                  <span className="heading-line" />
                  <span>December</span>
                  <span className="heading-line" />
                </div>

                <div className="door-number">
                  {doorNumber}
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

              {/* Brass door knob */}
              <div className="door-knob" aria-hidden="true">
                <span className="knob-highlight" />
              </div>

              {/* Small holly decorations */}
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
            </motion.button>
          ) : (
            <motion.section
              key="poem"
              className="poem-card"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <header className="poem-header">
                <p className="door-label">
                  Door {doorNumber}
                </p>

                <h1>
                  Tuuli trehvab Taani Tibu
                </h1>

                <div className="title-line" />
              </header>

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

              <button
                className="close-button"
                onClick={() => setOpen(false)}
              >
                Close door
              </button>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </main>
  )
}
