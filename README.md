# TIME MACHINE

An interactive educational adventure game for teenagers (12–13) learning English at A2–A2+ level.

Travel through time, discover Earth, and practise English grammar through real game mechanics — not worksheets.

## Features

- **3 Historical Eras**: Dinosaurs, First Humans, The World Changes
- **Interactive Games**: Scanner exploration, drag & drop, timeline ordering, route choices, city comparison slider
- **Grammar Focus**: Past Simple, was/were, could, used to, comparatives, will/might/could, sequencing
- **Progress System**: Stars, missions, fact cards — saved in localStorage
- **Earth Archive**: Collect fact cards during your travels
- **Audio System**: Music, ambience, SFX, voice (Web Speech API) with full controls
- **Time Machine Transitions**: Cinematic era travel animations
- **Responsive Design**: Desktop-first, tablet-friendly

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Project Structure

```
src/
  audio/          — Audio manager, sound generator, config
  components/
    audio/        — AudioControls, SpeakerButton
    game/         — Interactive game components
    layout/       — Header, navigation
    ui/           — Cards, timeline, mission complete, etc.
  context/        — Audio and progress state
  data/           — Eras, facts, game data
  pages/          — Home, Era, Archive
  types/          — TypeScript interfaces
public/
  images/         — Era hero images and game backgrounds
  audio/          — Audio asset folders (placeholder structure)
```

## Audio

The runnable prototype uses procedural Web Audio for music, ambience and SFX, plus the Web Speech API for spoken English. It does not request absent audio files. Production replacement prompts live in `asset-prompts/audio/production-prompts.md`.

The audio system uses Web Audio API for procedural SFX and Web Speech API for English voice. Replace placeholder sounds by updating paths in `src/audio/audioConfig.ts`.

Audio settings (music, ambience, SFX, voice, volume) persist in localStorage.

## Adding New Eras

Add a new entry to `src/data/eras.ts` following the `Era` interface. Create a game component and register it in `EraPage.tsx` GAME_MAP.

## License

Educational prototype — all content written for A2–A2+ English level.
