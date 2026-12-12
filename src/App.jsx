import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Gift, Snowflake } from 'lucide-react'

const base = import.meta.env.BASE_URL

// =====================================================
// POEM - COMPLETE 9 VERSES
// =====================================================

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

// =====================================================
// SHARED TEXTS
// =====================================================

const reuteLink = {
  text: 'Curious about the place? Have a look at Reute Restoran ↗',
  url: 'https://reute.ee/reute-restoran/'
}

const gingerbreadText = [
  'You’ve tried Estonian gingerbread and Finnish gingerbread.',
  'Now it’s Denmark’s turn. 🇩🇰🎄',
  'So today’s little Christmas challenge is three Danish gingerbread houses.',
  'We can build them, taste them and decide which country wins. ❤️'
]

const environmentText = [
  'Instead of buying you yet another hopelessly useless thing, I’ve decided to save the environment from the production of one more unnecessary plastic thing from China. 😇',
  'So today you’ll just have to “settle” for some warm and loving Christmas thoughts from me. ❤️'
]

const cookiesText = [
  'In Denmark we eat a lot of these cookies at Christmas, and ideally I should have baked them myself.',
  'Unfortunately, my Danish heritage apparently didn’t include the necessary baking skills. 😄',
  'So this box will have to do for now.',
  'But maybe I can “steal” some homemade ones from my sister and bring them back after Christmas, so you can compare. 🍪❤️'
]

const bowlingText = [
  'You choose the time and the place, and I’ll join you. 😊'
]

// =====================================================
// CALENDAR DAYS
// =====================================================

const calendarDays = {
  1: {
    type: 'image',
    title: 'Happy 1st of December, Teele 🎄',
    image: `${base}images/day-01-christmas-rose.jpg`,
    imageAlt: 'A Christmas rose',
    paragraphs: [
      'Just a little something to start December with.',
      'A Christmas rose and a warm thought from me to you. ❤️',
      'I hope December brings you lots of little reasons to smile.'
    ]
  },

  2: {
    type: 'image',
    title: 'A little something for 2027... ❤️',
    image: `${base}images/day-02-reute.jpg`,
    imageAlt: 'Reute Restoran in Võsu',
    paragraphs: [
      'I’m hoping that sometime next year I might manage to tempt you to Võsu.',
      'And if I do, perhaps I can also tempt you into joining me for a romantic dinner at Reute. 😊',
      'No date, no deadline. Just an invitation waiting for the right evening.'
    ],
    link: reuteLink
  },

  3: {
    type: 'bowling',
    title: 'How about a game of bowling? 🎳',
    paragraphs: bowlingText
  },

  4: {
    type: 'image',
    title: 'Danish gingerbread',
    image: `${base}images/day-04-danish-gingerbread.jpg`,
    imageAlt: 'Three Danish gingerbread houses',
    paragraphs: gingerbreadText
  },

  5: {
    type: 'hundred'
  },

  6: {
    type: 'message',
    title: 'Today is an environmentally friendly day. 🌍🎄',
    paragraphs: environmentText
  },

  7: {
    type: 'image',
    title: 'After another lovely Sunday together... ❤️',
    image: `${base}images/day-02-reute.jpg`,
    imageAlt: 'Reute Restoran in Võsu',
    paragraphs: [
      'I’m starting to hope that one day I might manage to tempt you all the way to Võsu. 😊',
      'And if I succeed, perhaps I can also tempt you into joining me for a romantic dinner at Reute.',
      'No date, no deadline. Just an invitation waiting for the right evening. ❤️'
    ],
    link: reuteLink
  },

  8: {
    type: 'message',
    title: 'Maybe it’s time for some real flowers. 💐❤️',
    paragraphs: [
      'The LEGO flowers were cute, but I’m starting to think that someone as lovely as you deserves a slightly more impressive bouquet. 😊',
      'So perhaps it’s time to upgrade to the real thing.',
      'There’s just one small problem... apparently “somewhere in Tallinn, please deliver to Teele” isn’t quite enough information. 😄',
      'So if you’re willing to trust me with your address, I’ll see what I can arrange.',
      'P.S. A time when you’re actually home might also be useful, so the poor delivery guy doesn’t make the trip for nothing.'
    ]
  },

  9: {
    type: 'image',
    title: 'Sig det med hjerter ❤️',
    image: `${base}images/day-06-danish-christmas-heart.jpg`,
    imageAlt: 'Traditional Danish woven heart and Plus-Plus Christmas heart',
    paragraphs: [
      'There isn’t really a good English expression for this, so you’ll get it in Danish:',
      '“Sig det med hjerter.” ❤️',
      'A traditional Danish Christmas tree has woven Christmas hearts as decorations. 🇩🇰🎄',
      'I couldn’t find one, and making one myself looked slightly too ambitious... 😄',
      'So I found the next best thing:',
      'a heart you get to build yourself. ❤️'
    ]
  },

  10: {
    type: 'image',
    title: 'I was going to give you a Christmas tree... 🎄',
    image: `${base}images/day-10-chocolate-christmas-tree.jpg`,
    imageAlt: 'Christmas-tree-shaped box of Celebrations chocolates',
    paragraphs: [
      'Then I remembered they are rather difficult to wrap.',
      'So I went for the chocolate version instead. 😄',
      'And with your children’s birthday, I thought they might help you eat it. ❤️'
    ]
  },

  11: {
    type: 'poem',
    title: 'Tuuli trehvab Taani Tibu'
  },

  12: {
    type: 'image',
    title: 'Danish gingerbread',
    image: `${base}images/day-04-danish-gingerbread.jpg`,
    imageAlt: 'Three Danish gingerbread houses',
    paragraphs: gingerbreadText
  },

  13: {
    type: 'image',
    title: 'Proper science requires proper equipment. 🧪🔬',
    image: `${base}images/day-13-physics-experiment.jpg`,
    imageAlt: 'Equipment for a physics experiment',
    paragraphs: [
      'With a master’s degree and all those years of studying, I think it’s only fair that you have the right equipment for your physics experiments.',
      'So I’ve decided to make a small investment in your scientific career. 😄',
      'I expect some groundbreaking discoveries!'
    ]
  },

  14: {
    type: 'environment',
    title: 'Today’s environmentally friendly Christmas present. 🌍🎄',
    paragraphs: environmentText
  },

  15: {
    type: 'image',
    title: 'Time for another little taste of Danish Christmas. 🇩🇰🎄',
    image: `${base}images/day-13-danish-christmas-cookies.jpg`,
    imageAlt: 'Danish Christmas cookies',
    paragraphs: cookiesText
  },

  16: {
    type: 'mcdonalds',
    title: 'A date at our favourite restaurant. 🍔🍟',
    paragraphs: [
      'I think we can agree that McDonald’s is the correct choice.',
      'The only difference is that you were clever enough to arrange your life with a McDonald’s close to both home and work.',
      'I apparently forgot to consider that when choosing where to live. 😄',
      'You choose when and where. I’m in. ❤️'
    ]
  },

  17: {
    type: 'image',
    title: 'A sauna evening in Võsu?',
    image: `${base}images/day-17-northern-lights.jpg`,
    imageAlt: 'Northern Lights over the water near Võsu',
    paragraphs: [
      'If I was lucky enough to match with you, maybe I’m lucky enough to make this happen again too. 😄',
      'Sauna, a cold trip outside, and if the sky decides to cooperate, maybe even a Northern Lights show.',
      'Worth a try? ❤️'
    ]
  },

  18: {
    type: 'bowling',
    title: 'How about a game of bowling? 🎳',
    paragraphs: bowlingText
  },

  // Day 19 is preserved from our earlier version.
  19: {
    type: 'image',
    title: 'Retro Danish gingerbread',
    image: `${base}images/day-19-retro-gingerbread.jpg`,
    imageAlt: 'Danish gingerbread from childhood',
    paragraphs: [
      'A little more Danish gingerbread. 🇩🇰🎄',
      'This is what gingerbread looked like when I was a kid.',
      'So apparently I’m now old enough for my childhood Christmas treats to be considered retro. 😂'
    ]
  }
}

// =====================================================
// SECRET LINKS
// =====================================================

const secretLinks = {
  RQS: 1,
  MFD: 2,
  ZKP: 3,
  KRM: 4,
  XHT: 5,
  GLV: 6,
  PNC: 7,
  YBF: 8,
  VXQ: 9,
  CBR: 10,
  TPL: 11,
  FYS: 12,
  DKC: 13,
  EKO: 14,
  CKS: 15,
  MCD: 16,
  NJF: 17,
  BWL: 18,
  BWS: 19
}

// =====================================================
// CHRISTMAS DOOR
// =====================================================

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

        <div className="door-number">{day}</div>

        <div className="door-stars" aria-hidden="true">
          <span className="star star-one">✦</span>
          <span className="star star-two">✦</span>
          <span className="star star-three">✦</span>
          <span className="star star-four">✦</span>
        </div>

        <Gift className="gift-icon" />

        <p className="tap-text">Tap to open</p>
      </div>
    </motion.button>
  )
}

// =====================================================
// POEM CONTENT
// =====================================================

function PoemContent() {
  return (
    <div className="poem">
      {poem.map((verse, i) => (
        <div className="verse" key={i}>
          {verse.map((line, j) => (
            <p key={j}>{line}</p>
          ))}
        </div>
      ))}
    </div>
  )
}

// =====================================================
// BOWLING ANIMATION
// =====================================================

function BowlingPin({ left, delay, rotate, x }) {
  return (
    <motion.div
      initial={{ rotate: 0, x: 0, y: 0 }}
      animate={{
        rotate: [0, 0, rotate],
        x: [0, 0, x],
        y: [0, 0, 18]
      }}
      transition={{
        duration: 2.4,
        delay,
        times: [0, 0.62, 1],
        ease: 'easeInOut',
        repeat: Infinity,
        repeatDelay: 1.4
      }}
      style={{
        position: 'absolute',
        left,
        bottom: 31,
        width: 22,
        height: 66,
        transformOrigin: 'center bottom'
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 6,
          top: 0,
          width: 10,
          height: 15,
          borderRadius: '50%',
          background: '#fffaf0'
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: 3,
          top: 11,
          width: 16,
          height: 51,
          borderRadius: '35% 35% 48% 48%',
          background:
            'linear-gradient(90deg,#eee5d4,#ffffff 48%,#e8dfcf)',
          border: '1px solid rgba(123,92,48,.25)'
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: 3,
          top: 21,
          width: 16,
          height: 5,
          background: '#b52838'
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: 3,
          top: 29,
          width: 16,
          height: 4,
          background: '#b52838'
        }}
      />
    </motion.div>
  )
}

function BowlingAnimation() {
  return (
    <div
      style={{
        width: '100%',
        maxWidth: 470,
        height: 260,
        margin: '0 auto 30px',
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 18,
        background:
          'linear-gradient(180deg,#173b36 0%,#173b36 35%,#c99a55 36%,#e0b875 100%)',
        border: '1px solid rgba(181,150,88,.42)',
        boxShadow: '0 12px 30px rgba(0,0,0,.18)'
      }}
      aria-label="Bowling ball knocking over bowling pins"
    >
      <BowlingPin left="68%" delay={0} rotate={-70} x={-25} />
      <BowlingPin left="74%" delay={0.04} rotate={66} x={27} />
      <BowlingPin left="80%" delay={0.08} rotate={82} x={35} />
      <BowlingPin left="71%" delay={0.02} rotate={-82} x={-38} />
      <BowlingPin left="77%" delay={0.06} rotate={74} x={42} />

      <motion.div
        initial={{ x: -90, rotate: 0 }}
        animate={{
          x: [-90, 370, 370],
          rotate: [0, 720, 720]
        }}
        transition={{
          duration: 2.4,
          times: [0, 0.64, 1],
          ease: 'easeIn',
          repeat: Infinity,
          repeatDelay: 1.4
        }}
        style={{
          position: 'absolute',
          left: '6%',
          bottom: 29,
          zIndex: 4,
          width: 58,
          height: 58,
          borderRadius: '50%',
          background:
            'radial-gradient(circle at 34% 28%,#586983 0 7%,#25344d 13%,#111827 70%)',
          boxShadow: '4px 8px 12px rgba(0,0,0,.38)'
        }}
      >
        <span
          style={{
            position: 'absolute',
            left: 19,
            top: 14,
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: '#050a12',
            boxShadow:
              '10px 3px 0 #050a12, 4px 11px 0 #050a12'
          }}
        />
      </motion.div>

      <motion.div
        animate={{
          opacity: [0, 0, 1, 0],
          scale: [0.5, 0.5, 1.2, 1.5]
        }}
        transition={{
          duration: 2.4,
          times: [0, 0.6, 0.72, 1],
          repeat: Infinity,
          repeatDelay: 1.4
        }}
        style={{
          position: 'absolute',
          right: '16%',
          bottom: 87,
          zIndex: 8,
          fontSize: 40
        }}
        aria-hidden="true"
      >
        💥
      </motion.div>
    </div>
  )
}

// =====================================================
// 100 ANIMATION
// =====================================================

function HundredAnimation({ onClose }) {
  const confetti = Array.from({ length: 24 })

  return (
    <motion.button
      type="button"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{
        appearance: 'none',
        width: '100%',
        minHeight: 620,
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        border: '3px solid rgba(226,188,89,.72)',
        borderRadius: 30,
        background:
          'radial-gradient(circle at center,#fff8df 0%,#f5e7c2 48%,#dbc081 100%)',
        boxShadow: '0 28px 75px rgba(0,0,0,.48)'
      }}
      aria-label="100"
    >
      {confetti.map((_, index) => {
        const angle = Math.PI * 2 * index / confetti.length
        const distance = 100 + (index % 5) * 17

        return (
          <motion.span
            key={index}
            initial={{
              opacity: 0,
              scale: 0,
              x: 0,
              y: 0
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0.5],
              x: Math.cos(angle) * distance,
              y: Math.sin(angle) * distance
            }}
            transition={{
              delay: 1.45 + index * 0.02,
              duration: 1.5,
              repeat: Infinity,
              repeatDelay: 2.1
            }}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: index % 3 === 0 ? 11 : 7,
              height: index % 3 === 0 ? 11 : 7,
              borderRadius: index % 2 === 0 ? '50%' : 2,
              background:
                ['#a82032', '#d9ad47', '#27654f'][index % 3]
            }}
          />
        )
      })}

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {['1', '0', '0'].map((number, index) => (
          <motion.span
            key={`${number}-${index}`}
            initial={{
              opacity: 0,
              x: index === 0 ? -250 : index === 2 ? 250 : 0,
              y: index === 1 ? -250 : 0,
              scale: 0.35
            }}
            animate={{
              opacity: 1,
              x: 0,
              y: 0,
              scale: index === 2 ? [1, 1.08, 1] : 1
            }}
            transition={{
              delay: index * 0.38,
              duration: 0.85,
              ease: 'backOut',
              scale:
                index === 2
                  ? {
                      delay: 1.55,
                      duration: 1,
                      repeat: Infinity,
                      repeatDelay: 2.2
                    }
                  : undefined
            }}
            style={{
              display: 'inline-block',
              color: index === 1 ? '#27654f' : '#8f2030',
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: 'clamp(100px,28vw,210px)',
              fontWeight: 700,
              lineHeight: 1,
              textShadow:
                '4px 7px 0 #d9ad47, 8px 13px 18px rgba(0,0,0,.24)'
            }}
          >
            {number}
          </motion.span>
        ))}
      </div>
    </motion.button>
  )
}

// =====================================================
// NEW: ENVIRONMENTAL GIFT ANIMATION
// =====================================================

function EnvironmentAnimation() {
  return (
    <div
      style={{
        width: '100%',
        maxWidth: 440,
        height: 310,
        margin: '0 auto 30px',
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 18,
        background:
          'radial-gradient(circle at 50% 38%, #fff9e7, #e6efd9)',
        border: '1px solid rgba(181,150,88,.35)',
        boxShadow: '0 10px 28px rgba(0,0,0,.14)'
      }}
      aria-label="An empty Christmas gift box opens and a heart floats out"
    >
      {/* Green planet */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{
          opacity: [0, 0, 1],
          scale: [0.5, 0.5, 1]
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          repeatDelay: 3
        }}
        style={{
          position: 'absolute',
          top: 28,
          right: 35,
          fontSize: 43
        }}
      >
        🌍
      </motion.div>

      {/* Floating heart */}
      <motion.div
        initial={{
          opacity: 0,
          y: 100,
          scale: 0.3
        }}
        animate={{
          opacity: [0, 0, 1, 1, 0],
          y: [100, 100, 10, -65, -100],
          scale: [0.3, 0.3, 1, 1.2, 1]
        }}
        transition={{
          duration: 4.5,
          times: [0, 0.25, 0.48, 0.75, 1],
          repeat: Infinity,
          repeatDelay: 1
        }}
        style={{
          position: 'absolute',
          left: '50%',
          top: 90,
          transform: 'translateX(-50%)',
          fontSize: 57,
          zIndex: 5
        }}
      >
        ❤️
      </motion.div>

      {/* Gift box */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 43,
          transform: 'translateX(-50%)',
          width: 165,
          height: 115,
          borderRadius: '0 0 12px 12px',
          background:
            'linear-gradient(120deg,#9b1e30,#c93648)',
          boxShadow: '0 12px 18px rgba(0,0,0,.22)',
          zIndex: 3
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            bottom: 0,
            width: 23,
            transform: 'translateX(-50%)',
            background: '#e6bd58'
          }}
        />

        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 34,
            height: 19,
            background: '#e6bd58'
          }}
        />
      </div>

      {/* Opening lid */}
      <motion.div
        animate={{
          rotate: [0, 0, -25, -25, 0],
          x: [0, 0, -32, -32, 0],
          y: [0, 0, -35, -35, 0]
        }}
        transition={{
          duration: 4.5,
          times: [0, 0.18, 0.36, 0.8, 1],
          repeat: Infinity,
          repeatDelay: 1
        }}
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 153,
          marginLeft: -91,
          width: 182,
          height: 30,
          borderRadius: 6,
          background: '#b7293c',
          border: '2px solid #8e1b2c',
          transformOrigin: 'left bottom',
          zIndex: 6
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            bottom: 0,
            width: 25,
            transform: 'translateX(-50%)',
            background: '#e6bd58'
          }}
        />
      </motion.div>
    </div>
  )
}

// =====================================================
// GOLDEN ARCHES FOR MCDONALD'S
// =====================================================

function GoldenArches() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        left: '50%',
        top: '52%',
        width: 360,
        height: 330,
        transform: 'translate(-50%,-50%)',
        opacity: 0.2,
        pointerEvents: 'none'
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 14,
          top: 6,
          width: 164,
          height: 300,
          border: '36px solid #ffc72c',
          borderBottom: 0,
          borderRadius: '95px 95px 0 0',
          transform: 'rotate(-4deg)'
        }}
      />

      <div
        style={{
          position: 'absolute',
          right: 14,
          top: 6,
          width: 164,
          height: 300,
          border: '36px solid #ffc72c',
          borderBottom: 0,
          borderRadius: '95px 95px 0 0',
          transform: 'rotate(4deg)'
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 118,
          width: 38,
          height: 188,
          transform: 'translateX(-50%)',
          background: '#ffc72c'
        }}
      />
    </div>
  )
}

function McDonaldsContent({ day }) {
  return (
    <div
      className="day-content"
      style={{
        position: 'relative',
        minHeight: 440,
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 20,
        background:
          'linear-gradient(145deg,rgba(151,28,37,.09),rgba(226,188,89,.15))'
      }}
    >
      <GoldenArches />

      <div
        className="day-message"
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 430,
          padding: '50px 26px',
          color: '#27372f',
          textShadow: '0 1px 2px rgba(255,255,255,.95)'
        }}
      >
        {day.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </div>
  )
}

// =====================================================
// STANDARD CONTENT
// =====================================================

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

      {day.type === 'bowling' && <BowlingAnimation />}

      {day.type === 'environment' && <EnvironmentAnimation />}

      <div className="day-message">
        {day.paragraphs?.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

        {day.link && (
          <p>
            <a
              href={day.link.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                marginTop: 5,
                color: '#8c292e',
                fontFamily: 'Arial, Helvetica, sans-serif',
                fontSize: 14,
                fontWeight: 700,
                textDecoration: 'none',
                borderBottom: '1px solid #b59658',
                paddingBottom: 3
              }}
            >
              {day.link.text}
            </a>
          </p>
        )}
      </div>
    </div>
  )
}

// =====================================================
// OPEN DOOR
// =====================================================

function OpenDoorContent({ dayNumber, day, onClose }) {
  if (day.type === 'hundred') {
    return <HundredAnimation onClose={onClose} />
  }

  return (
    <motion.section
      className={`poem-card calendar-content-card ${day.type}-card`}
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 15, scale: 0.98 }}
      transition={{ duration: 0.6 }}
    >
      <header className="poem-header">
        <p className="door-label">Door {dayNumber}</p>
        <h1>{day.title}</h1>
        <div className="title-line" />
      </header>

      {day.type === 'poem' ? (
        <PoemContent />
      ) : day.type === 'mcdonalds' ? (
        <McDonaldsContent day={day} />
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

// =====================================================
// INVALID CODE
// =====================================================

function SecretCodeMessage() {
  return (
    <main className="calendar-page">
      <section className="poem-card calendar-content-card">
        <header className="poem-header">
          <p className="door-label">
            Teele’s Christmas Calendar
          </p>

          <h1>Nothing to see here... 🎄</h1>
          <div className="title-line" />
        </header>

        <div className="day-message">
          <p>Nice try. 😄</p>
          <p>
            You’ll have to wait for your next Christmas surprise.
          </p>
        </div>
      </section>
    </main>
  )
}

// =====================================================
// MAIN APP
// =====================================================

export default function App() {
  const [open, setOpen] = useState(false)

  const params = new URLSearchParams(window.location.search)
  const giftCode = params.get('gift')?.trim().toUpperCase()

  const currentDayNumber = secretLinks[giftCode]
  const currentDay = calendarDays[currentDayNumber]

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
              key={`door-${currentDayNumber}`}
              day={currentDayNumber}
              onOpen={() => setOpen(true)}
            />
          ) : (
            <OpenDoorContent
              key={`content-${currentDayNumber}`}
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
