/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Quét tất cả file JS/JSX/TS/TSX trong thư mục src
    "./public/index.html", // Quét file HTML chính (nếu có)
  ],
  theme: {
    screens: {
      xs: '480px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
    },
    extend: {}, // Bạn có thể thêm các tùy chỉnh khác nếu cần
  },
  plugins: [], // Thêm plugin nếu cần (ví dụ: @tailwindcss/forms)
}
