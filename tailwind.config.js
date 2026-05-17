export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        wire: {
          50: "#fafafa",
          100: "#f5f5f5",
          200: "#e5e5e5",
          300: "#d4d4d4",
          400: "#a3a3a3",
          500: "#737373",
          600: "#525252",
          700: "#404040",
          800: "#262626",
          900: "#171717",
        },
        miniBlue: "#1557c0",
        miniYellow: "#ffe04d",
      },
      boxShadow: {
        wire: "0 18px 48px rgba(23, 23, 23, 0.08)",
        panel: "0 28px 80px rgba(23, 23, 23, 0.12)",
      },
    },
  },
  plugins: [],
};
