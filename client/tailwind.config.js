module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        apple: ['-apple-system','BlinkMacSystemFont','"SF Pro Display"','"Helvetica Neue"','sans-serif'],
      },
      colors: {
        apple: {
          blue: '#0071e3',
          dark: '#1d1d1f',
          gray: '#6e6e73',
          light: '#f5f5f7',
          white: '#ffffff',
        },
      },
      borderRadius: {
        apple: '18px',
      },
      transitionTimingFunction: {
        apple: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      }
    },
  },
  plugins: [],
};
