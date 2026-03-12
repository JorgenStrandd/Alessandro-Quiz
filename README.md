# Alessandro Quiz

A clean, browser-based quiz game with multiple categories, score tracking, and instant feedback.

## Features

- 4 categories: Science, History, Geography, Sports
- 10 random questions per round (shuffled each time)
- Instant right/wrong feedback with colour highlights
- Live score counter and progress bar
- Final results screen with performance message
- Fully responsive — works on mobile and desktop

## Project Structure

```
Alessandro-Quiz/
├── index.html              # App entry point
├── README.md
├── src/
│   ├── css/
│   │   └── style.css       # All styles
│   ├── js/
│   │   ├── quiz.js         # Quiz engine (state & logic)
│   │   └── app.js          # UI controller
│   └── data/
│       └── questions.js    # Question bank (20 questions)
└── assets/
    └── images/             # Place any images here
```

## Getting Started

Just open `index.html` in any modern browser — no build step or server required.

## Adding Questions

Edit `src/data/questions.js`. Each question follows this shape:

```js
{
  id: 21,
  category: "science",   // science | history | geography | sports
  text: "Your question here?",
  options: ["A", "B", "C", "D"],
  answer: 0              // 0-based index of the correct option
}
```

## License

MIT
