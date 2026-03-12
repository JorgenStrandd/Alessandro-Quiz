/**
 * questions.js
 * Quiz question bank. Each question has:
 *   id       - unique identifier
 *   category - one of: science, history, geography, sports
 *   text     - question text
 *   options  - array of 4 answer strings
 *   answer   - index (0-3) of the correct option
 */

const QUESTIONS = [
  // ── Science ──────────────────────────────────────────────
  {
    id: 1,
    category: "science",
    text: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    answer: 2
  },
  {
    id: 2,
    category: "science",
    text: "How many bones are in the adult human body?",
    options: ["196", "206", "216", "226"],
    answer: 1
  },
  {
    id: 3,
    category: "science",
    text: "What planet is known as the Red Planet?",
    options: ["Venus", "Jupiter", "Saturn", "Mars"],
    answer: 3
  },
  {
    id: 4,
    category: "science",
    text: "What is the speed of light (approximately)?",
    options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "600,000 km/s"],
    answer: 0
  },
  {
    id: 5,
    category: "science",
    text: "What gas do plants absorb during photosynthesis?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    answer: 2
  },

  // ── History ──────────────────────────────────────────────
  {
    id: 6,
    category: "history",
    text: "In what year did World War II end?",
    options: ["1943", "1944", "1945", "1946"],
    answer: 2
  },
  {
    id: 7,
    category: "history",
    text: "Who was the first President of the United States?",
    options: ["Thomas Jefferson", "John Adams", "Benjamin Franklin", "George Washington"],
    answer: 3
  },
  {
    id: 8,
    category: "history",
    text: "The ancient city of Rome was built on how many hills?",
    options: ["Five", "Six", "Seven", "Eight"],
    answer: 2
  },
  {
    id: 9,
    category: "history",
    text: "Which empire was ruled by Genghis Khan?",
    options: ["Ottoman Empire", "Mongol Empire", "Roman Empire", "Byzantine Empire"],
    answer: 1
  },
  {
    id: 10,
    category: "history",
    text: "In which year did the Berlin Wall fall?",
    options: ["1987", "1988", "1989", "1990"],
    answer: 2
  },

  // ── Geography ────────────────────────────────────────────
  {
    id: 11,
    category: "geography",
    text: "What is the capital of Australia?",
    options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
    answer: 2
  },
  {
    id: 12,
    category: "geography",
    text: "Which is the longest river in the world?",
    options: ["Amazon", "Yangtze", "Mississippi", "Nile"],
    answer: 3
  },
  {
    id: 13,
    category: "geography",
    text: "How many continents are there on Earth?",
    options: ["5", "6", "7", "8"],
    answer: 2
  },
  {
    id: 14,
    category: "geography",
    text: "Which country has the most natural lakes?",
    options: ["Russia", "Canada", "USA", "Brazil"],
    answer: 1
  },
  {
    id: 15,
    category: "geography",
    text: "Mount Everest is located in which mountain range?",
    options: ["Andes", "Alps", "Rockies", "Himalayas"],
    answer: 3
  },

  // ── Sports ───────────────────────────────────────────────
  {
    id: 16,
    category: "sports",
    text: "How many players are on a standard soccer team on the field?",
    options: ["9", "10", "11", "12"],
    answer: 2
  },
  {
    id: 17,
    category: "sports",
    text: "In which sport would you perform a 'slam dunk'?",
    options: ["Volleyball", "Basketball", "Tennis", "Baseball"],
    answer: 1
  },
  {
    id: 18,
    category: "sports",
    text: "How many rings are on the Olympic flag?",
    options: ["4", "5", "6", "7"],
    answer: 1
  },
  {
    id: 19,
    category: "sports",
    text: "Which country won the first FIFA World Cup in 1930?",
    options: ["Brazil", "Argentina", "Uruguay", "Italy"],
    answer: 2
  },
  {
    id: 20,
    category: "sports",
    text: "In tennis, what is the term for a score of zero?",
    options: ["Nil", "Null", "Love", "Zero"],
    answer: 2
  }
];
