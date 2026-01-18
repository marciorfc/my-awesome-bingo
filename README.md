# 🎮 Soc Ops Bingo

> **Turn any social mixer into an unforgettable game!** Find people who match fun prompts, tap your board, and be the first to get 5 in a row!

---

## 🎯 What is Soc Ops Bingo?

A **modern, interactive bingo game** built for in-person events, mixers, and icebreakers. Players move around the room finding others who match prompt questions (e.g., "Has visited 3+ countries" or "Knows how to juggle"), tap squares on their board, and win with 5 in a row—horizontally, vertically, or diagonally!

Perfect for:

- 🎉 Team building events
- 🤝 Networking mixers
- 🏢 Company all-hands meetings
- 🎓 Conference icebreakers
- 👥 Community gatherings

---

## ✨ Key Features

- **⚡ Lightning-fast gameplay** — Built with React 19 + TypeScript for smooth interactions
- **🎨 Beautiful & responsive design** — Works seamlessly on phones, tablets, and desktops (Tailwind CSS v4)
- **💾 Auto-save progress** — Your board state persists automatically in localStorage
- **🎲 Randomized board** — Every game is different with shuffled questions
- **♿ Accessible** — Full keyboard support and semantic HTML
- **🚀 Instant deployment** — Push to `main` and go live on GitHub Pages

---

## 🚀 Getting Started

### Prerequisites

- [Node.js 22](https://nodejs.org/) or higher
- npm or your favorite package manager

### Quick Start

```bash
# Install dependencies
npm install

# Start the dev server (hot reload included!)
npm run dev
```

Open your browser to the URL shown in the terminal and start playing!

### Build for Production

```bash
npm run build
```

The game auto-deploys to GitHub Pages whenever you push to `main` — no extra config needed.

---

## 📖 Customize Your Game

Want to change the questions or customize the experience?

👉 **[Read the Lab Guide](.lab/GUIDE.md)** for step-by-step instructions on:

- Adding your own questions
- Theming the game
- Deploying to your own domain
- And more!

---

## 📱 Architecture at a Glance

```
React 19 + TypeScript + Tailwind CSS v4
        ↓
   Vite (fast builds)
        ↓
   GitHub Pages (instant deploy)
```

- **State management:** `useBingoGame` hook
- **Game logic:** Pure utilities in `utils/`
- **Components:** Modular, styled with Tailwind
- **Data:** Questions stored in `src/data/questions.ts`

---

## 🧪 Development

```bash
# Run tests
npm test

# Lint code
npm run lint

# Type-check
npm run typecheck
```

---

## 📄 License

Licensed under the [MIT License](LICENSE).

---

**Ready to host your first game?** [Get started now](#-getting-started) or [read the full guide](.lab/GUIDE.md)! 🎉
