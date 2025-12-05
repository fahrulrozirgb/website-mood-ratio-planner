// postcss.config.mjs
const config = {
  plugins: {
    // Ganti dari 'tailwindcss' ke nama paket penuh
    "@tailwindcss/postcss": {},
    autoprefixer: {},
  },
};

export default config;
