/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/**/*.{js,jsx,ts,tsx}',
        './index.html',
        'node_modules/flowbite-react/**/*.{js,jsx,ts,tsx}',
        './node_modules/react-tailwindcss-datetimepicker/dist/react-tailwindcss-datetimepicker.js',
    ],
    theme: {
        extend: {},
    },
    plugins: [require('flowbite/plugin')],
};
