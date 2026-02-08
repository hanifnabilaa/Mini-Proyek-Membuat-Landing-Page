export default {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                saira: ['Saira', 'system-ui', 'sans-serif'],
            },
            colors: {
                'brand-primary': '#2fa898',
                'brand-dark': '#1e6a60',
            },
        },
    },
    plugins: [],
}
