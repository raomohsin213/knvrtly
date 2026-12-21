# Knvrtly

An interactive 3D web experience built with **React 19**, **TypeScript**, **Three.js (React Three Fiber)**, **GSAP**, and **Framer Motion**.

## Highlights

- **Interactive 3D Hero Environment:** Real-time WebGL scene built with `three`, `@react-three/fiber`, and `@react-three/drei`.
- **Fluid Motion & Micro-Interactions:** Choreographed transitions and scroll-driven motion using `gsap`, `framer-motion`, and a custom desktop `MagneticCursor`.
- **Dynamic Ambient Theming:** Global visual state and ambient color transitions powered by `zustand`.
- **Modular Section Architecture:** Lazy-loaded landing sections including `HeroEnvironment`, `BentoServices`, `TechStackSection`, `ProcessSection`, `ProjectVault`, `IndustryExpertise`, `TestimonialsSection`, `AboutSection`, `FaqSection`, and `ContactSection`.
- **Fast Production Bundling:** Built with Vite 7, Tailwind CSS v4, and `vite-plugin-singlefile`.

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Language** | React 19, TypeScript 5.9, Vite 7 |
| **3D & Graphics** | Three.js, `@react-three/fiber`, `@react-three/drei` |
| **Animation & Motion** | GSAP 3, Framer Motion |
| **Styling & State** | Tailwind CSS v4, `clsx`, `tailwind-merge`, Zustand |

## Project Structure

```text
src/
├── components/
│   ├── canvas/        # Three.js / R3F 3D HeroEnvironment
│   ├── layout/        # MegaNav, Footer
│   ├── sections/      # BentoServices, ProjectVault, TechStack, Process, FAQ, etc.
│   └── ui/            # MagneticCursor, Preloader
├── store/             # Zustand state management (useStore.ts)
├── utils/             # Class-name utilities (cn.ts)
├── App.tsx
└── main.tsx
```

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/raomohsin213/knvrtly.git
cd knvrtly

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Build for production
npm run build
```
