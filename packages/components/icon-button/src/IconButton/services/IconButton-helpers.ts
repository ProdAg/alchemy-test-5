import { SIZES } from "@vibe/shared";

const sizesMap = {
  [SIZES.XXS]: "var(--size-16)",
  [SIZES.XS]: "var(--size-24)",
  [SIZES.SMALL]: "var(--size-32)",
  [SIZES.MEDIUM]: "var(--size-40)",
  [SIZES.LARGE]: "var(--size-48)"
} as const;

export type Size = (typeof SIZES)[keyof typeof SIZES];

export function getWidthHeight(size: Size) {
  return {
    width: sizesMap[size],
    height: sizesMap[size]
  };
}
