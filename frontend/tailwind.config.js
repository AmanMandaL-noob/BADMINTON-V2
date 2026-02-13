/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#4F46E5", // Indigo 600
                secondary: "#ec4899", // Pink 500
                dark: "#0f172a", // Slate 900
                light: "#f8fafc", // Slate 50
                accent: "#8b5cf6", // Violet 500
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
