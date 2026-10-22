Quiz Master — Stress Free Student

A playful, calming quiz game built for students to take a mental break — pick a category, answer tricky questions, get cheered on by an original anime-style mascot, unlock achievement badges, chat with a simple AI helper, or just breathe for a minute.

Pure HTML, CSS, and vanilla JavaScript — no build tools, no dependencies, no backend. Open it and it works.

✨ Features

- Login / Sign Up — new users get an instant demo email + password generated for them (no backend, session-only accounts)
- 4 quiz categories-10 tricky questions each: General Knowledge, Science & Nature, Wellness & Calm, Fun Trivia
- Animated SVG mascot that reacts live with different expressions for correct / incorrect answers
- Motivation Corner — 6 original characters with their own encouraging quotes (tap a card to cycle quotes)
- Achievements — Bronze / Silver / Gold badges per category based on your score
- AI Chat — a lightweight chat box (currently echoes back what you type — easy to extend into a real responder)
- Breathing exercise — a simple guided breathing animation
- Dark mode toggle
- Fully responsive — works on phones, tablets, and desktop

📁 Project Structure


├── login.html   → all page markup/sections
├── style.css    → design system, layout, responsiveness
└── script.js    → app logic (auth, quiz, mascot, achievements, chat)


🖥️ Run It Locally

No installation needed:

1. Download all three files into the same folder
2. Double-click login.html to open it in your browser

That's it — everything runs client-side.

> Keep the file names exactly as-is (`style.css`, `script.js`) and in the same folder as `login.html`, since the page links to them with relative paths.

⚠️ Known Limitations

- Accounts and achievements reset on page refresh — they're stored in memory (JavaScript variables), not a real database, since this is a front-end-only demo. If you want accounts/scores to persist across visits, the next step would be adding `localStorage` (client-side, no server needed) or a real backend with a database.
- The AI Chat currently just echoes back what you type — it's a placeholder that's easy to wire up to a real chatbot API later.

🔧 Ideas for Extending This

- Persist accounts/scores with `localStorage` or a backend (e.g. Firebase, Supabase)
- Add a leaderboard across users
- Add a timer per question
- Connect the AI Chat to a real language model API
- Add more categories or a difficulty selector

Deployment link:https://student-stress-free-quiz.netlify.app

Made with 💜 for stressed-out students everywhere.
