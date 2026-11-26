/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    // "./index.html", "./src/**/*.{html,js}"
    "./*.{html,njk}", // Quét index.html, menu.html, contact.html và các file .njk ở thư mục gốc
    "./_includes/**/*.{html,njk}", // Quét toàn bộ component và layout trong thư mục _includes
    "./src/**/*.{html,js}", // Giữ lại đường dẫn src cũ của bạn
    "./js/**/*.js",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
