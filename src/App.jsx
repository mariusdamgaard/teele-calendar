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
