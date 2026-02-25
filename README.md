# 🎭 LaughLingo — Jokes in Your Language

A multilingual joke website built with **Express**, **Node.js**, **Axios**, and **EJS**.  
Uses the [JokeAPI](https://jokeapi.dev/) to fetch jokes in 6 different languages.

## Supported Languages
🇬🇧 English · 🇩🇪 German · 🇪🇸 Spanish · 🇫🇷 French · 🇵🇹 Portuguese · 🇨🇿 Czech

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start the development server
```bash
nodemon index.js
```

Or without nodemon:
```bash
node index.js
```

### 3. Open in your browser
```
http://localhost:3000
```

## Project Structure
```
joke-app/
├── index.js              # Express server & routes
├── package.json
├── README.md
├── views/
│   ├── index.ejs         # Home page (language picker)
│   └── joke.ejs          # Joke display page
└── public/
    └── styles/
        └── style.css     # All styles
```

## How It Works
1. User visits `/` and picks a language from the grid
2. Form POSTs to `/joke` with the selected language code
3. Server calls JokeAPI: `https://v2.jokeapi.dev/joke/Any?lang={code}`
4. Response is rendered via EJS — single jokes show directly, two-part jokes hide the punchline behind a reveal button
5. Errors are caught and displayed as user-friendly messages

## API Used
- **JokeAPI v2** — `https://v2.jokeapi.dev/`  
  Free, no authentication required, CORS enabled.
