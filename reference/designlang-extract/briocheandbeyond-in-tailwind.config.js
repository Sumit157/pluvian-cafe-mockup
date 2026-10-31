/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(43, 100%, 97%)',
            '100': 'hsl(43, 100%, 94%)',
            '200': 'hsl(43, 100%, 86%)',
            '300': 'hsl(43, 100%, 76%)',
            '400': 'hsl(43, 100%, 64%)',
            '500': 'hsl(43, 100%, 50%)',
            '600': 'hsl(43, 100%, 40%)',
            '700': 'hsl(43, 100%, 32%)',
            '800': 'hsl(43, 100%, 24%)',
            '900': 'hsl(43, 100%, 16%)',
            '950': 'hsl(43, 100%, 10%)',
            DEFAULT: '#ffc93c'
        },
        secondary: {
            '50': 'hsl(0, 77%, 97%)',
            '100': 'hsl(0, 77%, 94%)',
            '200': 'hsl(0, 77%, 86%)',
            '300': 'hsl(0, 77%, 76%)',
            '400': 'hsl(0, 77%, 64%)',
            '500': 'hsl(0, 77%, 50%)',
            '600': 'hsl(0, 77%, 40%)',
            '700': 'hsl(0, 77%, 32%)',
            '800': 'hsl(0, 77%, 24%)',
            '900': 'hsl(0, 77%, 16%)',
            '950': 'hsl(0, 77%, 10%)',
            DEFAULT: '#e43130'
        },
        accent: {
            '50': 'hsl(2, 74%, 97%)',
            '100': 'hsl(2, 74%, 94%)',
            '200': 'hsl(2, 74%, 86%)',
            '300': 'hsl(2, 74%, 76%)',
            '400': 'hsl(2, 74%, 64%)',
            '500': 'hsl(2, 74%, 50%)',
            '600': 'hsl(2, 74%, 40%)',
            '700': 'hsl(2, 74%, 32%)',
            '800': 'hsl(2, 74%, 24%)',
            '900': 'hsl(2, 74%, 16%)',
            '950': 'hsl(2, 74%, 10%)',
            DEFAULT: '#7a1512'
        },
        'neutral-50': '#000000',
        'neutral-100': '#262422',
        background: '#fff7ee',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'Poppins',
            'sans-serif'
        ],
        heading: [
            'Bricolage Grotesque',
            'sans-serif'
        ],
        font2: [
            'Gochi Hand',
            'sans-serif'
        ]
    },
    fontSize: {
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '28.8px'
            }
        ],
        '94.72': [
            '94.72px',
            {
                lineHeight: '96.6144px',
                letterSpacing: '-2.368px'
            }
        ],
        '69.12': [
            '69.12px',
            {
                lineHeight: '70.5024px',
                letterSpacing: '-1.728px'
            }
        ],
        '46.4': [
            '46.4px',
            {
                lineHeight: '47.328px',
                letterSpacing: '-1.16px'
            }
        ],
        '41.6': [
            '41.6px',
            {
                lineHeight: '41.6px'
            }
        ],
        '30.4': [
            '30.4px',
            {
                lineHeight: '33.44px'
            }
        ],
        '29.0304': [
            '29.0304px',
            {
                lineHeight: '29.0304px',
                letterSpacing: '2.90304px'
            }
        ],
        '21.6': [
            '21.6px',
            {
                lineHeight: '33.48px'
            }
        ],
        '19.2': [
            '19.2px',
            {
                lineHeight: '31.68px',
                letterSpacing: '-0.192px'
            }
        ],
        '17.2': [
            '17.2px',
            {
                lineHeight: '28.38px'
            }
        ],
        '16.8': [
            '16.8px',
            {
                lineHeight: '16.8px',
                letterSpacing: '-0.168px'
            }
        ],
        '15.2': [
            '15.2px',
            {
                lineHeight: '25.08px'
            }
        ],
        '14.72': [
            '14.72px',
            {
                lineHeight: '14.72px'
            }
        ],
        '14.4': [
            '14.4px',
            {
                lineHeight: '14.4px'
            }
        ]
    },
    spacing: {
        '1': '2px',
        '16': '32px',
        '20': '40px',
        '22': '44px',
        '24': '48px',
        '28': '56px',
        '32': '64px',
        '40': '80px',
        '45': '90px',
        '77px': '77px',
        '115px': '115px'
    },
    borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '14px',
        xl: '24px',
        full: '999px'
    },
    boxShadow: {
        xs: 'rgb(43, 14, 12) 0px 5px 0px 0px',
        sm: 'rgb(122, 21, 18) 0px 8px 0px 0px',
        md: 'rgba(255, 201, 60, 0.18) 0px 0px 0px 6px, rgba(255, 201, 60, 0.45) 0px 0px 34px 0px',
        lg: 'rgba(60, 6, 4, 0.45) 0px 30px 60px 0px'
    },
    transitionDuration: {
        '200': '0.2s',
        '250': '0.25s',
        '300': '0.3s',
        '350': '0.35s',
        '400': '0.4s',
        '600': '0.6s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.2, 0.8, 0.2, 1)'
    },
    container: {
        center: true,
        padding: '16px'
    },
    maxWidth: {
        container: '1180px'
    }
},
  },
};
