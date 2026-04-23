import type { Config } from "tailwindcss";

const preset: Partial<Config> = {
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f3fbf8",
          100: "#d7f3e7",
          200: "#afe7d1",
          300: "#7ed7b5",
          400: "#47bd91",
          500: "#209977",
          600: "#157b62",
          700: "#13624f",
          800: "#124d40",
          900: "#103f35"
        },
        ink: "#0f172a",
        sand: "#f6f1e8"
      },
      boxShadow: {
        soft: "0 18px 40px -20px rgba(15, 23, 42, 0.25)"
      },
      borderRadius: {
        xl2: "1.25rem"
      }
    }
  }
};

export default preset;

