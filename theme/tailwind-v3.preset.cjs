/*
  Tailwind CSS v3 preset. In tailwind.config:
    presets: [require("./cbe-design-spec/theme/tailwind-v3.preset.cjs")]
  Load cbe-theme.css in your global CSS so the variables exist.
*/
module.exports = {
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--cbe-font)"],
        heading: ["var(--cbe-font)"],
      },
      colors: {
        royalty: { DEFAULT: "var(--cbe-royalty)", deep: "var(--cbe-royalty-deep)" },
        joy: "var(--cbe-joy)",
        "big-energy": "var(--cbe-big-energy)",
        excellence: "var(--cbe-excellence)",
        futures: "var(--cbe-futures)",
        "cbe-accent": "var(--cbe-accent)",
        tint: "var(--cbe-tint)",
        page: "var(--cbe-page)",
        "success-text": "var(--cbe-success-text)",
        "warning-text": "var(--cbe-warning-text)",
      },
      fontSize: {
        "cbe-caption": ["13px", "1.5"],
        "cbe-small": ["14px", "1.5"],
        "cbe-body": ["16px", "1.5"],
        "cbe-title": ["18px", "1.3"],
        "cbe-section": ["22px", "1.2"],
        "cbe-page": ["30px", "1.2"],
        "cbe-display": ["40px", "1.1"],
      },
      borderRadius: {
        control: "6px",
        surface: "10px",
      },
    },
  },
};
