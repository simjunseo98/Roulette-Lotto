// 새로운 체계적인 컬러 스케일
const COLOR_SCALE = {
  // Basic Colors
  WHITE: "#FFFFFF",
  BLACK: "#000000",

  // Gray Scale (50부터 900까지)
  GRAY: {
    50: "#F9FAFB",
    100: "#F3F4F6",
    200: "#E5E7EB",
    300: "#D1D5DB",
    400: "#9CA3AF",
    500: "#6B7280",
    600: "#4B5563",
    700: "#374151",
    800: "#1F2937",
    900: "#111827",
  },

  // Blue Scale
  BLUE: {
    50: "#EFF6FF",
    100: "#DBEAFE",
    200: "#BFDBFE",
    300: "#93C5FD",
    400: "#60A5FA",
    500: "#3B82F6",
    600: "#2563EB",
    700: "#1D4ED8",
    800: "#1E40AF",
    900: "#1E3A8A",
  },

  // Green Scale
  GREEN: {
    50: "#F0FDF4",
    100: "#DCFCE7",
    200: "#BBF7D0",
    300: "#86EFAC",
    400: "#4ADE80",
    500: "#22C55E",
    600: "#16A34A",
    700: "#15803D",
    800: "#166534",
    900: "#14532D",
  },

  // Red Scale
  RED: {
    50: "#FEF2F2",
    100: "#FEE2E2",
    200: "#FECACA",
    300: "#FCA5A5",
    400: "#F87171",
    500: "#EF4444",
    600: "#DC2626",
    700: "#B91C1C",
    800: "#991B1B",
    900: "#7F1D1D",
  },

  // Orange Scale
  ORANGE: {
    50: "#FFF7ED",
    100: "#FFEDD5",
    200: "#FED7AA",
    300: "#FDBA74",
    400: "#FB923C",
    500: "#F97316",
    600: "#EA580C",
    700: "#C2410C",
    800: "#9A3412",
    900: "#7C2D12",
  },

  // Yellow Scale
  YELLOW: {
    50: "#FEFCE8",
    100: "#FEF3C7",
    200: "#FDE68A",
    300: "#FCD34D",
    400: "#FBBF24",
    500: "#F59E0B",
    600: "#D97706",
    700: "#B45309",
    800: "#92400E",
    900: "#78350F",
  },

  // Brand Main Scale
  MAIN: {
    50: "#F7FFE6",
    100: "#EFFFCC",
    200: "#E3FF99",
    300: "#D7FF66",
    400: "#C9FF33",
    500: "#C1FF00", // 기존 MAIN 컬러
    600: "#9ACD00",
    700: "#739B00",
    800: "#4C6900",
    900: "#263600",
  },
};

const BRAND_COLOR = {
  KAKAO: {
    DEFAULT: "#FEE500",
    TEXT: "#3C1E1E", // 카카오톡 로고 텍스트 컬러 (예시)
  },
  S9: "#FF6A25",
  X: {
    DEFAULT: "#000000",
    TEXT: "#FFFFFF",
  },
  FACEBOOK: {
    DEFAULT: "#1877F2",
    TEXT: "#FFFFFF",
  },
};

export { COLOR_SCALE, BRAND_COLOR };
