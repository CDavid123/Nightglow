// The six brightness stages. Each one hides light dimmer than its black point
// and shows a slightly wider part of the image.

export type Stage = {
  /** Share of the full image width that is visible: 1 is the whole image. */
  frame: number;
  /** Brightness below this (0 to 1) is hidden. */
  blackPoint: number;
};

export const STAGES: readonly Stage[] = [
  {frame: 0.83, blackPoint: 0.62},
  {frame: 0.87, blackPoint: 0.5},
  {frame: 0.9, blackPoint: 0.38},
  {frame: 0.93, blackPoint: 0.26},
  {frame: 0.97, blackPoint: 0.14},
  {frame: 1, blackPoint: 0.03},
];
