/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "Pretendard",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        cyan: "0 0 36px rgba(34, 211, 238, 0.28)",
        "cyan-soft": "0 0 22px rgba(14, 165, 233, 0.22)",
      },
      backgroundImage: {
        "radial-grid":
          "radial-gradient(circle at 50% 50%, rgba(34,211,238,0.16), transparent 28rem)",
      },
    },
  },
  plugins: [],
};
