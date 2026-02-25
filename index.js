// ============================================================
// Joke App - Tells jokes in the user's chosen language
// Uses JokeAPI: https://jokeapi.dev/
// ============================================================

import express from "express";
import axios from "axios";

const app = express();
const PORT = 3000;

// Middleware for parsing form data and serving static files
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Set EJS as the templating engine
app.set("view engine", "ejs");

// ---- Language config ----
// JokeAPI supports these language codes
const SUPPORTED_LANGUAGES = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "pt", label: "Português", flag: "🇵🇹" },
  { code: "cs", label: "Čeština", flag: "🇨🇿" },
];

// ---- Routes ----

// GET / — Render the home page with language options
app.get("/", (req, res) => {
  res.render("index", { languages: SUPPORTED_LANGUAGES, error: null });
});

// POST /joke — Fetch a joke from JokeAPI in the selected language
app.post("/joke", async (req, res) => {
  const { language } = req.body;

  // Validate that the submitted language is one we support
  const selectedLang = SUPPORTED_LANGUAGES.find((l) => l.code === language);
  if (!selectedLang) {
    return res.render("index", {
      languages: SUPPORTED_LANGUAGES,
      error: "Please select a valid language.",
    });
  }

  try {
    // Call JokeAPI with the selected language
    // We exclude NSFW, racist, sexist, and explicit content for a clean experience
    const response = await axios.get(
      `https://v2.jokeapi.dev/joke/Any?lang=${language}&blacklistFlags=nsfw,racist,sexist,explicit`
    );

    const jokeData = response.data;

    // JokeAPI returns either a "single" joke or a two-part "twopart" joke
    let jokeText = null;
    let jokeSetup = null;
    let jokeDelivery = null;

    if (jokeData.type === "single") {
      jokeText = jokeData.joke;
    } else if (jokeData.type === "twopart") {
      jokeSetup = jokeData.setup;
      jokeDelivery = jokeData.delivery;
    }

    // Render the joke page with the joke data and language info
    res.render("joke", {
      language: selectedLang,
      jokeText,
      jokeSetup,
      jokeDelivery,
      category: jokeData.category,
      languages: SUPPORTED_LANGUAGES,
    });
  } catch (err) {
    // Log the error on the server side for debugging
    console.error("JokeAPI error:", err.message);

    // Show a user-friendly error message if the API call fails
    res.render("index", {
      languages: SUPPORTED_LANGUAGES,
      error: "Couldn't fetch a joke right now. Please try again in a moment!",
    });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Joke app running at http://localhost:${PORT}`);
});
