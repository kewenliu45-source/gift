/**
 * Surprise Gift Design Tokens
 *
 * Typed constants for the warm, personal-shopper visual system.
 * These tokens define the brand's visual language and must be used
 * consistently across all public and admin UI.
 *
 * Source: docs/design/UI_BASELINE.md, docs/architecture/SOLUTION_BLUEPRINT.md
 */

// ─── Color Tokens ────────────────────────────────────────────────────────────

export const colors = {
  // Background colors
  background: {
    /** Primary page background - warm white / ivory */
    primary: "#FAF8F5",
    /** Secondary card/section background */
    card: "#FFFFFF",
    /** Blush accent background */
    blush: "#FFF0F0",
    /** Peach accent background */
    peach: "#FFF5EB",
    /** Pale sage accent background */
    sage: "#F0F5F0",
    /** PayPal section background */
    paypalBlue: "#F0F5FF",
    /** Admin sidebar background */
    adminSidebar: "#F5F3F0",
  },

  // Text colors
  text: {
    /** Primary body text - deep charcoal */
    primary: "#2D2D2D",
    /** Secondary/muted text */
    secondary: "#6B6B6B",
    /** Tertiary/hint text */
    tertiary: "#9B9B9B",
    /** Text on colored backgrounds */
    inverse: "#FFFFFF",
  },

  // Brand colors
  brand: {
    /** Primary CTA - soft coral / warm red */
    coral: "#E8725C",
    /** Coral hover state */
    coralHover: "#D4614C",
    /** Coral active/pressed state */
    coralActive: "#C05540",
    /** Coral disabled state */
    coralDisabled: "#F0B8AE",
    /** WeChat green - only for WeChat contact areas */
    wechatGreen: "#07C160",
    /** WeChat green hover */
    wechatGreenHover: "#06AD56",
  },

  // Border colors
  border: {
    /** Default border */
    default: "#E5E2DD",
    /** Light border for cards */
    light: "#F0EDE8",
    /** Focus ring color */
    focus: "#E8725C",
  },

  // Status colors
  status: {
    success: "#2E7D32",
    error: "#D32F2F",
    warning: "#ED6C02",
    info: "#0288D1",
  },
} as const;

// ─── Typography Tokens ────────────────────────────────────────────────────────

export const typography = {
  fontFamily: {
    /**
     * Primary font stack - modern, clear, slightly rounded sans-serif
     * Uses system fonts for performance and native feel
     */
    sans: [
      "Inter",
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "Roboto",
      '"Helvetica Neue"',
      "Arial",
      "sans-serif",
    ].join(", "),
    /** Monospace for technical content */
    mono: ['"SF Mono"', "Consolas", '"Liberation Mono"', "Menlo", "monospace"].join(", "),
  },

  fontSize: {
    xs: "0.75rem", // 12px
    sm: "0.875rem", // 14px
    base: "1rem", // 16px
    lg: "1.125rem", // 18px
    xl: "1.25rem", // 20px
    "2xl": "1.5rem", // 24px
    "3xl": "1.875rem", // 30px
    "4xl": "2.25rem", // 36px
    "5xl": "3rem", // 48px
  },

  fontWeight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },

  lineHeight: {
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 1.75,
  },

  letterSpacing: {
    tight: "-0.025em",
    normal: "0",
    wide: "0.025em",
    wider: "0.05em",
  },
} as const;

// ─── Spacing Tokens ───────────────────────────────────────────────────────────

export const spacing = {
  0: "0",
  1: "0.25rem", // 4px
  2: "0.5rem", // 8px
  3: "0.75rem", // 12px
  4: "1rem", // 16px
  5: "1.25rem", // 20px
  6: "1.5rem", // 24px
  8: "2rem", // 32px
  10: "2.5rem", // 40px
  12: "3rem", // 48px
  16: "4rem", // 64px
  20: "5rem", // 80px
  24: "6rem", // 96px
} as const;

// ─── Border Radius Tokens ─────────────────────────────────────────────────────

export const borderRadius = {
  none: "0",
  sm: "4px",
  md: "8px",
  lg: "12px",
  xl: "16px",
  full: "9999px",
} as const;

// ─── Shadow Tokens ────────────────────────────────────────────────────────────

export const shadows = {
  none: "none",
  sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)",
  lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)",
} as const;

// ─── Image Aspect Ratio Tokens ────────────────────────────────────────────────

export const imageAspectRatios = {
  /** Product category card image */
  categoryCard: 4 / 3,
  /** Homepage hero image */
  hero: 16 / 9,
  /** Thumbnail/small preview */
  thumbnail: 1,
  /** WeChat QR code */
  qrCode: 1,
} as const;

// ─── Breakpoint Tokens ────────────────────────────────────────────────────────

export const breakpoints = {
  mobile: "390px",
  tablet: "768px",
  desktop: "1024px",
  wide: "1440px",
} as const;

// ─── Layout Tokens ────────────────────────────────────────────────────────────

export const layout = {
  /** Maximum content width */
  maxContentWidth: "1200px",
  /** Admin sidebar width */
  adminSidebarWidth: "240px",
  /** Header height */
  headerHeight: "64px",
  /** Card padding */
  cardPadding: spacing[6],
  /** Section padding */
  sectionPadding: {
    mobile: spacing[10],
    desktop: spacing[16],
  },
} as const;

// ─── Animation Tokens ─────────────────────────────────────────────────────────

export const animation = {
  duration: {
    fast: "150ms",
    normal: "200ms",
    slow: "300ms",
  },
  easing: {
    default: "cubic-bezier(0.4, 0, 0.2, 1)",
    in: "cubic-bezier(0.4, 0, 1, 1)",
    out: "cubic-bezier(0, 0, 0.2, 1)",
  },
} as const;

// ─── Z-Index Tokens ───────────────────────────────────────────────────────────

export const zIndex = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
} as const;
