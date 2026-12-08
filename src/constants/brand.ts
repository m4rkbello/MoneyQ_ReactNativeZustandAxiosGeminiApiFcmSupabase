export const Brand = {
  orange: "#FFC067",
  cyan: "#66F4FF",
  sky: "#66C4FF",
  slate: "#7D99AA",
};

export const AuthColors = {
  light: {
    background: "#F4FAFD",
    card: "#FFFFFF",
    text: "#0B2533",
    placeholder: Brand.slate,
    border: Brand.slate,
    focus: Brand.sky,
    button: Brand.sky,
    buttonText: "#0B2533",
    link: "#1479B8", // darker sky blue so links are readable on light backgrounds
    error: "#B45309",
    accent: Brand.orange,
  },
  dark: {
    background: "#0B1A24",
    card: "#12293A",
    text: "#EAF6FC",
    placeholder: Brand.slate,
    border: "#2B4558",
    focus: Brand.cyan,
    button: Brand.sky,
    buttonText: "#0B2533",
    link: Brand.cyan,
    error: Brand.orange,
    accent: Brand.orange,
  },
};
