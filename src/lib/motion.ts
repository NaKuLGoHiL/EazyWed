/** Shared motion language. Keep every animation on these curves. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const; // ease-out-quint: entrances
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const; // movement

export const SPRING = { type: "spring", stiffness: 300, damping: 30, mass: 0.8 } as const;
export const SPRING_SOFT = { type: "spring", stiffness: 260, damping: 30 } as const;

export const DURATION = { micro: 0.2, reveal: 0.7, hero: 1.1 } as const;

/** Reveal when 15% inside the viewport, only once. */
export const VIEWPORT = { once: true, margin: "0px 0px -15% 0px" } as const;
