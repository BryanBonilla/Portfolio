// A clip-path "wave" used to reveal content like water rising over it.
// Both states have the SAME number of polygon points (8), in the same
// order, so the browser can interpolate smoothly between them — that's
// the one hard requirement for animating clip-path polygons.

// Fully collapsed to a flat line at the bottom: nothing is visible.
export const WAVE_CLOSED =
  "polygon(0% 100%, 0% 100%, 20% 100%, 40% 100%, 60% 100%, 80% 100%, 100% 100%, 100% 100%)";

// Risen all the way up, with a gentle wavy top edge.
export const WAVE_OPEN =
  "polygon(0% 100%, 0% 6%, 20% 0%, 40% 5%, 60% 0%, 80% 5%, 100% 0%, 100% 100%)";

export const WAVE_TRANSITION = { duration: 0.85, ease: [0.22, 1, 0.36, 1] } as const;
