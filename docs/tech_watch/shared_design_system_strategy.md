# 🎨 Stratégie Design System Partagé (Tokens Only)
**Projet:** Milo
**Tech Stack:** Tailwind CSS v4 (Web) + NativeWind v5 (Mobile)
**Date:** 16 Janvier 2026

## 1. La Philosophie : "Shared Tokens, Native Components"
Contrairement à une approche "Universal Components" (complexe et fragile), nous choisissons de :
1.  **Partager les Tokens** : Couleurs, Typographies, Espacements via un fichier CSS global (`packages/ui`).
2.  **Séparer les Composants** : 
    *   **Web** : Composants React/HTML natifs (`<div>`, `<button>`) optimisés pour le DOM.
    *   **Mobile** : Composants React Native (`<View>`, `<Pressable>`) optimisés pour le toucher et la performance native.

Cette approche garantit la meilleure UX sur chaque plateforme sans hacks (`react-native-web`).

## 2. Architecture du Package `packages/ui`
Ce package sera très léger. Il sert de "Source of Truth" pour le Design.

```
packages/ui/
├── src/
│   └── styles/
│       └── global.css    # Définitions @theme (Couleurs militaires, etc.)
└── package.json
```

## 3. Flux de Données Style

### A. Définition (`packages/ui`)
Nous utilisons la configuration CSS-first de Tailwind v4.

```css
/* packages/ui/src/styles/global.css */
@theme {
  --color-milo-kaki-500: oklch(0.45 0.12 115);
  --color-milo-sand-500: oklch(0.85 0.05 85);
  --font-sans: "Inter", system-ui;
}
```

### B. Consommation Web (`apps/web`)
Next.js importe directement ce fichier CSS. Tailwind v4 génère les classes utilitaires basées sur ces tokens.
```tsx
// apps/web/components/Button.tsx
export const Button = () => (
  <button className="bg-milo-kaki-500 text-white ...">NextJS Button</button>
);
```

### C. Consommation Mobile (`apps/mobile`)
NativeWind v5 utilise ce même CSS pour générer des styles natifs.
```tsx
// apps/mobile/components/Button.tsx
export const Button = () => (
    <Pressable className="bg-milo-kaki-500 ...">
        <Text>Native Button</Text>
    </Pressable>
);
```

## 4. Résumé du Plan d'Action
1.  **Packages UI** : Contient uniquement `global.css` avec le thème.
2.  **Apps** : Configurent Tailwind/NativeWind pour "voir" ce fichier.
3.  **Dev** : Chaque équipe implémente ses composants avec les classes utilitaires partagées.

