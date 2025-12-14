module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class", // use class strategy so we toggle via a provider
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f5f8ff",
          100: "#e9f0ff",
          500: "#2563eb", // example brand blue
        },
      },
    },
  },
  plugins: [],
};
