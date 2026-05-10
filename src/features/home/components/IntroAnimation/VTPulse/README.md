# VTPulse — Intro Animation

Two themed intro animations for the **VTPulse** brand.  
Each is a self-contained React component with its own CSS Module.

---

## File structure

```
VTPulse/
├── index.js                  ← barrel export (use this)
├── useIntroSequence.js       ← shared phase/timing hook
├── VTPulseDark.jsx           ← 🌑 dark variant  (blue + black)
├── VTPulseDark.module.css    ← dark styles
├── VTPulseLight.jsx          ← ☀️  light variant (green + white)
└── VTPulseLight.module.css   ← light styles
```

---

## Quick start

```jsx
// Pick one variant manually:
import { VTPulseDark }  from "./VTPulse";
import { VTPulseLight } from "./VTPulse";

// Or let it auto-select from the OS preference:
import { VTPulseAuto } from "./VTPulse";

function App() {
  return (
    <>
      <VTPulseAuto onComplete={() => console.log("intro done")} />
      {/* rest of your app */}
    </>
  );
}
```

---

## Props

| Prop         | Type       | Default | Description                                              |
|------------- |----------- |---------|----------------------------------------------------------|
| `onComplete` | `function` | —       | Called when the sequence finishes naturally or is skipped |
| `trigger`    | `number`   | `1`     | Increment to replay the animation (e.g. on a button click) |

---

## Animation sequence

| Time (ms) | Phase      | What happens                                      |
|-----------|------------|---------------------------------------------------|
| 0         | boot       | Screen visible, all elements hidden               |
| 600       | sweep      | Colored beam sweeps left → right                  |
| 1 100     | typing     | Letters drop in one by one with blur + scaleY     |
| 3 600     | showing    | Logo stable; **pulse rings** expand outward; tagline in |
| 6 000     | glitch     | 2 × burst of random letter distortion             |
| 6 500     | deleting   | Letters exit right → left                         |
| 8 200     | exit       | Whole screen crushes + flares out                 |
| 9 200     | done       | Component unmounts                                |

---

## Pulse animation

Three `pulseRing` `<div>`s are absolutely positioned around the logo wrapper.  
Each ring is a rounded border that animates `scale` from `0.88 → 1.55` and  
`opacity` from `0.5 → 0` with a **0.7 s stagger** between them, creating the  
expanding concentric-ring pulse effect.  

This is active only during the `showing` and `glitch` phases.

---

## Customisation

| What to change      | Where                              |
|---------------------|------------------------------------|
| Brand name / letters | `WORD` constant in `useIntroSequence.js` |
| Timing              | `TIMELINE` object in `useIntroSequence.js` |
| Blue accent color   | CSS custom properties in `VTPulseDark.module.css` |
| Green accent color  | CSS custom properties in `VTPulseLight.module.css` |
| Pulse ring count    | Add/remove `<div className={styles.pulseRing} />` in either JSX |
| Pulse speed         | `animation` duration on `.pulseRing` in CSS |

---

## Dependencies

- React 17 +  
- CSS Modules (built into Create React App, Vite, Next.js, etc.)  
- Google Fonts: **Bebas Neue** + **Space Mono** (loaded via `@import` in each CSS module)
