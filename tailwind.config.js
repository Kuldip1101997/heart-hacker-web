/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      width: {
        '128': '32rem',
        'max-w-8xl': '80%'
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      colors: {
        'customBlue':'#0A1A3C',
        'custom-blue': "#0A1A3C",
        'custom-black': "#232323",
        'custom-lightGray': "#E6E6E6",
        'custom-darkBlue': "#05225A",
        'custom-gray': "#09193B",
        'custom-newBlack': "#0A0700",
        'custom-blackColor': "#1A1A1A",
        'custom-red': "#F83A3A",
        'custom-yellow': "#F7BD34",
        'custom-newYellow': "#F3AF0F",
        'custom-offWhite': "#F9F9F9",
        'custom-newBlackColor': "#333333",
        'custom-darkGray': "#666666",
        'custom-newBlackColors': "#080000",
        'custom-darkGrayColor': "#2B2525",
        'custom-green': "#339999",
        'custom-newGray': "#7B7B7B",
        'custom-linearGradientYellow1': "#F1CB46",
        'custom-linearGradientYellow2': "#FA964B",
        'custom-linearGradientYellow3': "#FFC968",
        'custom-darkYellow': "#BF9902"
      }
    },
  },
  plugins: [],
};
