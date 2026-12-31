# CLEAR Smart TV

Interactive accessible streaming prototype for Smart TV, designed by Judith Lopez.

Open `index.html` or the GitHub Pages demo. The TV screen is 1920x1080 and scales to fit the browser window.

## What works

- Home with featured title, six content rows of 12 titles each (10 genre cards with artwork), left and right scroll arrows on every row with a live 1-4 of 12 counter, and My List
- Spoken interface feedback in English (en-GB voice when available)
- Remote-style navigation with arrow keys, Enter to select, Escape or Backspace to go back
- Full mouse support for the web demo: hover mirrors the remote focus, click anything, scroll or drag long pages, and click or drag the playback progress bar to seek
- Screen reader support: labelled controls, aria-current navigation, switches and radios, live announcements for view, voice, results and setting changes, and a focus trap in the title dialog
- Voice search simulation with listening, processing, success and error states, plus an on-screen remote keyboard and optional real microphone recognition where the browser supports it
- Search results with audio description badges
- Playback with play, pause, rewind and forward 10 seconds, captions and working settings for subtitles, captions, audio description, language and text size
- Voice control mode in playback, including an error and retry example
- Accessibility settings with real effects: high contrast, text size, reduced clutter, clear focus, subtitles, audio description, spoken feedback and voice options, saved in localStorage

No build step. Plain HTML, CSS and JavaScript.
