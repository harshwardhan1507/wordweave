# WordWeave ✍️

> *Five words. Two minutes. One story.*

A creative writing prompt generator with a built-in focus timer — designed to spark your imagination and sharpen your writing speed. Generate five curated word prompts and race against the clock to weave them into a story.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎲 **Smart Word Generation** | Get 5 unique prompts per round — 3 story-themed, 2 modern/tech-themed — from hand-curated word lists |
| ⏱️ **Focus Timer** | 2-minute countdown with an animated SVG progress ring to keep you in the zone |
| 🃏 **Interactive Word Cards** | Click to mark words as used (green highlight); selections auto-reset on new generation |
| 🌙 **Dark Glassmorphism UI** | Sleek dark interface with cyan-violet gradient accents |

---

## 🛠️ Tech Stack

- **React 19** + **TypeScript** — type-safe, component-driven UI
- **Tailwind CSS 4** — utility-first styling
- **Vite** — lightning-fast dev server and build tool

---

## 🚀 Getting Started

### Prerequisites
- Node.js `v18+`
- npm or yarn

### Installation

```bash
# Clone the repo
git clone https://github.com/your-username/wordweave.git
cd wordweave

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build       # Compile and bundle
npm run preview     # Preview the production build locally
```

---

## 🎮 How to Use

1. **Generate** — Hit **Generate Words** to receive 5 fresh writing prompts
2. **Mark** — Click individual word cards to highlight them as you use them in your story
3. **Write** — Start your story in your preferred editor; use the built-in timer to track your session
4. **Challenge** — Try to use all 5 words before the 2-minute timer runs out
5. **Repeat** — Generate new words anytime; your selections reset automatically for a clean slate

---

## 📁 Project Structure

```
wordweave/
├── public/
├── src/
│   ├── components/     # Reusable UI components (WordCard, Timer, etc.)
│   ├── data/           # Curated word lists
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── tailwind.config.ts
└── vite.config.ts
```

---

## 🗺️ Roadmap

- [ ] Custom timer duration settings
- [ ] Word category filters (sci-fi, fantasy, romance, etc.)
- [ ] Save & export your story drafts
- [ ] Streak tracker for daily writing challenges
- [ ] Share prompts via URL

---

## 📄 License

MIT © [Harsh Wardhan](https://github.com/harshwardhan1507)

---

<p align="center">Built with ☕ and too many unfinished stories</p>
