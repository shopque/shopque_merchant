/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          '-6': '#1a2c32',
          '-5': '#2d464c',
          '-4': '#325158',
          '-3': '#356169',
          '-2': '#3b757f',
          '-1': '#438e96',
          '0': '#5faab1',
          '1': '#92cace',
          '2': '#bfe0e2',
          '3': '#ddeff0',
          '4': '#f2f9f9',
        },
        secondary: {
          '-5': '#2f2f46',
          '-4': '#4b4969',
          '-3': '#5a587f',
          '-2': '#6b6998',
          '-1': '#7d7cab',
          '0': '#9d9ec2',
          '1': '#b4b7d1',
          '2': '#d0d2e2',
          '3': '#e5e6ef',
          '4': '#f1f2f6',
          '5': '#f7f7fb',
        },
        text: {
          white: '#ffffff',
          '0': '#efefef',
          '1': '#dcdcdc',
          '2': '#bdbdbd',
          '3': '#989898',
          '4': '#7c7c7c',
          '5': '#656565',
          '6': '#525252',
          '7': '#464646',
          '8': '#3d3d3d',
          '9': '#292929',
          black: '#000000',
        },
      },
      fontFamily: {
        federo: ['Federo', 'sans-serif'],
        jaldi: ['Jaldi', 'sans-serif'],
        figtree: ['Figtree', 'sans-serif'],
        istokweb: ['IstokWeb', 'sans-serif'],
        farro: ['Farro', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
``