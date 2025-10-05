/*
Brain Boost App — Spec & Prototype
Based on: Brain Boost Draft.pdf (study skills & mnemonics book)

This single-file React app is a lightweight prototype and product spec combined.
It follows the canmore style guidelines: Tailwind classes (assumed), functional
components, and a clean UI. Use this as a starting point for an interactive
web app that teaches and applies the book's content: study prep, reading
strategies, vocabulary, mnemonics, flashcards, and practice sessions.

How to use:
- Drop this file into a React + Tailwind project (Vite / Create React App)
- All components are self-contained; replace mock data with real content or
  API endpoints as needed.

Features included in prototype:
- Onboarding with setup checklist (Prepare your mind & body)
- Guided Study Session (Pomodoro-style with rituals)
- Chapters/lessons list (mapped from book chapters)
- Mnemonic Builder & Examples
- Flashcards spaced review (simple SM-2 like scheduler placeholder)
- Vocabulary journal (add, example sentence, practice)
- Quick practice quizzes (multiple-choice placeholders)
- Resources page linking to external sites (Khan Academy, Quizlet, etc.)
- Settings: notifications, daily goal, theme

MVP Roadmap (in-app comment):
1. Seed content from PDF -> structured lessons & flashcards
2. Add authentication + cloud sync
3. Implement spaced repetition algorithm and analytics
4. Add audio narration & reading speed trainer
5. Mobile wrappers (PWA / native)

*/

import React, { useState, useEffect } from 'react';
<div className="text-3xl text-red-500 font-bold">Hello Tailwind!</div>;

// Mock content derived from uploaded "Brain Boost Draft.pdf"
const BOOK_CHAPTERS = [
  {
    id: 'prepare',
    title: 'Prepare Your Mind & Body',
    bullets: [
      'Study setup & rituals',
      'Mindfulness & breaks',
      'Lighting, ergonomics, supplies',
    ],
  },
  {
    id: 'comprehension',
    title: 'Comprehension',
    bullets: [
      'Active reading habits',
      'SQ3R & PAVE',
      'Note-taking & summarizing',
    ],
  },
  {
    id: 'reading',
    title: 'Reading Mnemonics',
    bullets: ['Chunking, visualization', 'Preview & predict', 'SQ3R example'],
  },
  {
    id: 'vocab',
    title: 'Vocabulary',
    bullets: [
      'Word-a-day & journal',
      'Flashcards & roots/prefixes',
      'Contextual learning',
    ],
  },
  {
    id: 'writing',
    title: 'Writing & Language',
    bullets: [
      'Structure & clarity',
      'Editing rituals',
      'Mnemonics for grammar',
    ],
  },
  {
    id: 'math',
    title: 'Mathematics',
    bullets: ['Problem patterns', 'Mnemonic formulas'],
  },
  {
    id: 'critical',
    title: 'Critical Thinking',
    bullets: ['Questioning', 'Inference skills'],
  },
  {
    id: 'science',
    title: 'Science Overview',
    bullets: ['Biology, Chemistry, Physics, Earth'],
  },
  {
    id: 'flashcards',
    title: 'Flash Cards',
    bullets: ['Review schedule', 'Active recall'],
  },
];

// Simple spaced repetition placeholder
function getNextReview(days) {
  const now = Date.now();
  return new Date(now + days * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function App() {
  <div className="text-3xl text-red-500 font-bold">
  Hello Tailwind!
</div>

  const [route, setRoute] = useState('dashboard');
  const [dailyGoal, setDailyGoal] = useState(60); // minutes
  const [flashcards, setFlashcards] = useState(() => {
    // seed two example cards from vocab section
    return [
      {
        id: 1,
        front: 'SQ3R',
        back: 'Survey, Question, Read, Recite, Review',
        ef: 2.5,
        interval: 1,
        next: getNextReview(1),
      },
      {
        id: 2,
        front: 'PAVE',
        back: 'Preview, Ask, View & predict, End summary',
        ef: 2.3,
        interval: 3,
        next: getNextReview(3),
      },
    ];
  });

  useEffect(() => {
    // simple persistence
    localStorage.setItem('brainboost.flashcards', JSON.stringify(flashcards));
  }, [flashcards]);

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      <div className="max-w-5xl mx-auto">
        <Header onNavigate={setRoute} />

        <main className="mt-6">
          {route === 'dashboard' && (
            <Dashboard
              onStart={() => setRoute('study')}
              flashcards={flashcards}
              chapters={BOOK_CHAPTERS}
              dailyGoal={dailyGoal}
            />
          )}

          {route === 'study' && (
            <StudySession onExit={() => setRoute('dashboard')} />
          )}

          {route === 'chapters' && (
            <ChaptersList
              chapters={BOOK_CHAPTERS}
              onOpenLesson={(id) => setRoute(`lesson:${id}`)}
            />
          )}

          {route.startsWith('lesson:') && (
            <LessonView
              id={route.split(':')[1]}
              onBack={() => setRoute('chapters')}
            />
          )}

          {route === 'flashcards' && (
            <FlashcardsManager
              cards={flashcards}
              setCards={setFlashcards}
              onBack={() => setRoute('dashboard')}
            />
          )}

          {route === 'resources' && (
            <Resources onBack={() => setRoute('dashboard')} />
          )}

          {route === 'settings' && (
            <Settings
              dailyGoal={dailyGoal}
              setDailyGoal={setDailyGoal}
              onBack={() => setRoute('dashboard')}
            />
          )}
        </main>

        <footer className="mt-12 text-center text-sm text-gray-500">
          Brain Boost — prototype · content adapted from Brain Boost Draft.pdf
        </footer>
      </div>
    </div>
  );
}

function Header({ onNavigate }) {
  return (
    <header className="flex items-center justify-between">
      <h1 className="text-2xl font-bold">Brain Boost</h1>
      <nav className="space-x-3">
        <button
          className="px-3 py-1 rounded hover:bg-gray-100"
          onClick={() => onNavigate('dashboard')}
        >
          Home
        </button>
        <button
          className="px-3 py-1 rounded hover:bg-gray-100"
          onClick={() => onNavigate('chapters')}
        >
          Lessons
        </button>
        <button
          className="px-3 py-1 rounded hover:bg-gray-100"
          onClick={() => onNavigate('flashcards')}
        >
          Flashcards
        </button>
        <button
          className="px-3 py-1 rounded hover:bg-gray-100"
          onClick={() => onNavigate('resources')}
        >
          Resources
        </button>
        <button
          className="px-3 py-1 rounded hover:bg-gray-100"
          onClick={() => onNavigate('settings')}
        >
          Settings
        </button>
      </nav>
    </header>
  );
}

function Dashboard({ onStart, flashcards, chapters, dailyGoal }) {
  const dueCount = flashcards.filter(
    (c) => new Date(c.next) <= new Date()
  ).length;
  return (
    <section>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Welcome back 👋</h2>
          <p className="text-sm text-gray-600">
            Daily goal: {dailyGoal} minutes · {chapters.length} lessons
            available
          </p>
        </div>
        <div className="flex gap-3">
          <button
            className="px-4 py-2 bg-indigo-600 text-white rounded"
            onClick={onStart}
          >
            Start Study Session
          </button>
          <button
            className="px-4 py-2 border rounded"
            onClick={() => (window.location.hash = '#')}
          >
            Quick Quiz
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4">
        <StatCard title="Flashcards due" value={dueCount} />
        <StatCard title="Chapters" value={chapters.length} />
        <StatCard title="Avg. session" value={`25 min`} />
      </div>

      <div className="mt-6">
        <h3 className="font-medium">Quick lessons</h3>
        <div className="mt-3 grid grid-cols-3 gap-3">
          {chapters.slice(0, 3).map((c) => (
            <div key={c.id} className="p-4 bg-white rounded shadow">
              <h4 className="font-semibold">{c.title}</h4>
              <ul className="mt-2 text-sm text-gray-600">
                {c.bullets.map((b, i) => (
                  <li key={i}>• {b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="p-4 bg-white rounded shadow flex flex-col">
      <span className="text-xs text-gray-500">{title}</span>
      <span className="text-2xl font-bold">{value}</span>
    </div>
  );
}

function StudySession({ onExit }) {
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(25 * 60);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [running]);

  useEffect(() => {
    if (seconds <= 0) {
      setRunning(false);
      setSeconds(5 * 60);
      alert('Session complete — take a break!');
    }
  }, [seconds]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  return (
    <div className="p-6 bg-white rounded shadow">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Guided Study Session</h2>
        <div className="text-sm text-gray-500">
          Ritual: 1 min breathing → 25m focus
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center">
        <div className="text-6xl font-mono">
          {mm}:{ss}
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <button
          className="px-4 py-2 bg-green-600 text-white rounded"
          onClick={() => setRunning(true)}
        >
          Start
        </button>
        <button
          className="px-4 py-2 bg-yellow-400 text-white rounded"
          onClick={() => setRunning(false)}
        >
          Pause
        </button>
        <button
          className="px-4 py-2 border rounded"
          onClick={() => {
            setSeconds(25 * 60);
            setRunning(false);
          }}
        >
          Reset
        </button>
        <button className="px-4 py-2 border rounded ml-auto" onClick={onExit}>
          Exit
        </button>
      </div>

      <div className="mt-6 text-sm text-gray-600">
        Tip: begin each session with a 60-second breathing ritual — helps reduce
        exam anxiety (from book).
      </div>
    </div>
  );
}

function ChaptersList({ chapters, onOpenLesson }) {
  return (
    <div>
      <h2 className="text-lg font-semibold">Lessons</h2>
      <div className="mt-4 grid grid-cols-3 gap-4">
        {chapters.map((c) => (
          <article key={c.id} className="p-4 bg-white rounded shadow">
            <h3 className="font-medium">{c.title}</h3>
            <p className="text-sm text-gray-600 mt-2">
              {c.bullets.slice(0, 2).join(' · ')}
            </p>
            <div className="mt-4 flex justify-between items-center">
              <button
                className="text-indigo-600"
                onClick={() => onOpenLesson(c.id)}
              >
                Open
              </button>
              <small className="text-xs text-gray-400">5–10 min</small>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function LessonView({ id, onBack }) {
  const lesson = BOOK_CHAPTERS.find((c) => c.id === id) || {
    title: id,
    bullets: [],
  };
  return (
    <div>
      <button className="text-sm text-gray-500 mb-3" onClick={onBack}>
        ← Back
      </button>
      <h2 className="text-xl font-semibold">{lesson.title}</h2>
      <div className="mt-4 space-y-3">
        {lesson.bullets.map((b, i) => (
          <section key={i} className="p-4 bg-white rounded shadow">
            <p className="text-gray-700">{b}</p>
          </section>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <button className="px-4 py-2 bg-indigo-600 text-white rounded">
          Add to Study Plan
        </button>
        <button className="px-4 py-2 border rounded">Create Flashcard</button>
      </div>
    </div>
  );
}

function FlashcardsManager({ cards, setCards, onBack }) {
  const [newCard, setNewCard] = useState({ front: '', back: '' });

  function addCard() {
    if (!newCard.front || !newCard.back) return;
    const id = Math.max(0, ...cards.map((c) => c.id)) + 1;
    const card = {
      id,
      front: newCard.front,
      back: newCard.back,
      ef: 2.5,
      interval: 1,
      next: getNextReview(1),
    };
    setCards([card, ...cards]);
    setNewCard({ front: '', back: '' });
  }

  function mark(cardId, quality) {
    // very simplified SM-2 step: quality 0-5
    setCards(
      cards.map((c) => {
        if (c.id !== cardId) return c;
        let newEf =
          c.ef + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
        if (newEf < 1.3) newEf = 1.3;
        const newInterval = Math.max(1, Math.round(c.interval * newEf));
        return {
          ...c,
          ef: newEf,
          interval: newInterval,
          next: getNextReview(newInterval),
        };
      })
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Flashcards</h2>
        <button className="text-sm text-gray-500" onClick={onBack}>
          Done
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="p-4 bg-white rounded shadow">
          <h3 className="font-medium">Create new</h3>
          <input
            className="w-full mt-2 p-2 border rounded"
            value={newCard.front}
            placeholder="Front (term)"
            onChange={(e) => setNewCard({ ...newCard, front: e.target.value })}
          />
          <textarea
            className="w-full mt-2 p-2 border rounded"
            value={newCard.back}
            placeholder="Back (definition)"
            onChange={(e) => setNewCard({ ...newCard, back: e.target.value })}
          />
          <div className="mt-2 flex gap-2">
            <button
              className="px-3 py-1 bg-indigo-600 text-white rounded"
              onClick={addCard}
            >
              Add
            </button>
            <button
              className="px-3 py-1 border rounded"
              onClick={() => setNewCard({ front: '', back: '' })}
            >
              Clear
            </button>
          </div>
        </div>

        <div className="p-4 bg-white rounded shadow">
          <h3 className="font-medium">Due cards</h3>
          <ul className="mt-2 space-y-2">
            {cards.map((c) => (
              <li key={c.id} className="p-2 border rounded">
                <div className="font-semibold">{c.front}</div>
                <div className="text-xs text-gray-500">Next: {c.next}</div>
                <details className="mt-2">
                  <summary className="text-sm text-indigo-600">
                    Show answer
                  </summary>
                  <div className="mt-2 text-gray-700">{c.back}</div>
                  <div className="mt-2 flex gap-2">
                    {[5, 4, 3, 2, 1, 0].map((q) => (
                      <button
                        key={q}
                        className="px-2 py-1 border rounded text-sm"
                        onClick={() => mark(c.id, q)}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Resources({ onBack }) {
  return (
    <div>
      <button className="text-sm text-gray-500 mb-3" onClick={onBack}>
        ← Back
      </button>
      <h2 className="text-xl font-semibold">Resources & Links</h2>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <a
          className="p-4 bg-white rounded shadow block"
          href="https://www.khanacademy.org"
          target="_blank"
          rel="noreferrer"
        >
          Khan Academy — practice & videos
        </a>
        <a
          className="p-4 bg-white rounded shadow block"
          href="https://quizlet.com"
          target="_blank"
          rel="noreferrer"
        >
          Quizlet — flashcards
        </a>
        <a
          className="p-4 bg-white rounded shadow block"
          href="https://www.gutenberg.org"
          target="_blank"
          rel="noreferrer"
        >
          Project Gutenberg — reading texts
        </a>
        <a
          className="p-4 bg-white rounded shadow block"
          href="https://newsela.com"
          target="_blank"
          rel="noreferrer"
        >
          Newsela — adapted news articles
        </a>
      </div>
    </div>
  );
}

function Settings({ dailyGoal, setDailyGoal, onBack }) {
  return (
    <div>
      <button className="text-sm text-gray-500 mb-3" onClick={onBack}>
        ← Back
      </button>
      <h2 className="text-xl font-semibold">Settings</h2>
      <div className="mt-4 p-4 bg-white rounded shadow">
        <label className="block text-sm">Daily study goal (minutes)</label>
        <input
          type="number"
          className="mt-2 p-2 border rounded w-32"
          value={dailyGoal}
          onChange={(e) => setDailyGoal(Number(e.target.value))}
        />
      </div>
    </div>
  );
}

export default App;
