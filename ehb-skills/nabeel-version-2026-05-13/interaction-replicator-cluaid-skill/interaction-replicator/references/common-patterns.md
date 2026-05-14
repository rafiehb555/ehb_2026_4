# Common Interaction Patterns Reference

## Table of Contents
1. [CSS Transition Recipes](#css-transition-recipes)
2. [Scroll Animation Patterns](#scroll-animation-patterns)
3. [Modal & Overlay Animations](#modal--overlay-animations)
4. [Navigation Patterns](#navigation-patterns)
5. [Loading & Skeleton Patterns](#loading--skeleton-patterns)
6. [Reduced Motion Utilities](#reduced-motion-utilities)

---

## CSS Transition Recipes

### Button Hover Lift
```css
.button {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
.button:active {
  transform: translateY(0);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
```

### Card Hover Elevation
```css
.card {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
              box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
}
```

### Underline Link Animation
```css
.link {
  position: relative;
  text-decoration: none;
}
.link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background: currentColor;
  transition: width 0.3s ease;
}
.link:hover::after {
  width: 100%;
}
```

### Input Focus Glow
```css
.input {
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  border: 1px solid #d1d5db;
}
.input:focus {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
  outline: none;
}
```

---

## Scroll Animation Patterns

### Fade Up on Scroll (React)
```typescript
// components/FadeUp.tsx
'use client';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Box, type SxProps } from '@mui/material';

interface FadeUpProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  distance?: number;
  sx?: SxProps;
}

export function FadeUp({
  children,
  delay = 0,
  duration = 600,
  distance = 30,
  sx,
}: FadeUpProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <Box
      ref={ref}
      sx={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : `translateY(${distance}px)`,
        transition: `opacity ${duration}ms ease ${delay}ms, transform ${duration}ms ease ${delay}ms`,
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}
```

### Counter Animation (animates numbers counting up)
```typescript
// hooks/useCountUp.ts
'use client';
import { useState, useEffect, useRef } from 'react';

export function useCountUp(end: number, duration: number = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const startTime = performance.now();

    function update(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }, [started, end, duration]);

  return { count, ref };
}
```

---

## Modal & Overlay Animations

### Fade + Scale In
```typescript
// MUI Dialog transition
const dialogTransition = {
  entering: { opacity: 1, transform: 'scale(1)' },
  entered: { opacity: 1, transform: 'scale(1)' },
  exiting: { opacity: 0, transform: 'scale(0.95)' },
  exited: { opacity: 0, transform: 'scale(0.95)' },
};

// CSS for the overlay
const overlayStyles = {
  transition: 'opacity 0.2s ease',
  '&.MuiBackdrop-root': {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
};
```

### Slide Up Modal
```css
@keyframes slideUp {
  from { transform: translateY(100%); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.modal-enter {
  animation: slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

---

## Navigation Patterns

### Hamburger Menu Animation
```css
.hamburger-line {
  transition: transform 0.3s ease, opacity 0.3s ease;
}
.hamburger.open .line-1 {
  transform: rotate(45deg) translate(5px, 5px);
}
.hamburger.open .line-2 {
  opacity: 0;
}
.hamburger.open .line-3 {
  transform: rotate(-45deg) translate(5px, -5px);
}
```

### Mobile Drawer Slide
```typescript
// MUI Drawer with custom transition
<Drawer
  anchor="right"
  open={open}
  onClose={onClose}
  SlideProps={{
    timeout: { enter: 300, exit: 200 },
    easing: { enter: 'cubic-bezier(0.4, 0, 0.2, 1)', exit: 'cubic-bezier(0.4, 0, 0.2, 1)' },
  }}
>
```

---

## Loading & Skeleton Patterns

### Shimmer Skeleton
```css
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

.skeleton {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 4px;
}
```

### Fade-In Image Load
```typescript
// components/FadeImage.tsx
'use client';
import { useState } from 'react';
import Image, { type ImageProps } from 'next/image';

export function FadeImage(props: ImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <Image
      {...props}
      style={{
        ...props.style,
        opacity: loaded ? 1 : 0,
        transition: 'opacity 0.4s ease',
      }}
      onLoad={() => setLoaded(true)}
    />
  );
}
```

---

## Reduced Motion Utilities

### Global Reduced Motion Hook
```typescript
// hooks/useReducedMotion.ts
'use client';
import { useState, useEffect } from 'react';

export function useReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(query.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    query.addEventListener('change', handler);
    return () => query.removeEventListener('change', handler);
  }, []);

  return prefersReduced;
}
```

### Usage
```typescript
const prefersReduced = useReducedMotion();
const transition = prefersReduced ? 'none' : 'all 0.3s ease';
```
