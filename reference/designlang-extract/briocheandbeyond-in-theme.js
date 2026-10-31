// React Theme — extracted from https://briocheandbeyond.in
// Compatible with: Chakra UI, Stitches, Vanilla Extract, or any CSS-in-JS

/**
 * TypeScript type definition for this theme:
 *
 * interface Theme {
 *   colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
    neutral50: string;
    neutral100: string;
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '16': string;
    '24': string;
    '94.72': string;
    '69.12': string;
    '46.4': string;
    '41.6': string;
    '30.4': string;
    '29.0304': string;
    '21.6': string;
    '19.2': string;
    '17.2': string;
    '16.8': string;
 *   };
 *   space: {
    '2': string;
    '32': string;
    '40': string;
    '44': string;
    '48': string;
    '56': string;
    '64': string;
    '77': string;
    '80': string;
    '90': string;
    '115': string;
 *   };
 *   radii: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
 *   };
 *   shadows: {
    none: string;
    sm: string;
    md: string;
    xl: string;
 *   };
 *   states: {
 *     hover: { opacity: number };
 *     focus: { opacity: number };
 *     active: { opacity: number };
 *     disabled: { opacity: number };
 *   };
 * }
 */

export const theme = {
  "colors": {
    "primary": "#ffc93c",
    "secondary": "#e43130",
    "accent": "#7a1512",
    "background": "#fff7ee",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#262422"
  },
  "fonts": {
    "body": "'Poppins', sans-serif"
  },
  "fontSizes": {
    "16": "16px",
    "24": "24px",
    "94.72": "94.72px",
    "69.12": "69.12px",
    "46.4": "46.4px",
    "41.6": "41.6px",
    "30.4": "30.4px",
    "29.0304": "29.0304px",
    "21.6": "21.6px",
    "19.2": "19.2px",
    "17.2": "17.2px",
    "16.8": "16.8px"
  },
  "space": {
    "2": "2px",
    "32": "32px",
    "40": "40px",
    "44": "44px",
    "48": "48px",
    "56": "56px",
    "64": "64px",
    "77": "77px",
    "80": "80px",
    "90": "90px",
    "115": "115px"
  },
  "radii": {
    "sm": "4px",
    "md": "8px",
    "lg": "14px",
    "xl": "24px",
    "full": "999px"
  },
  "shadows": {
    "none": "rgb(43, 14, 12) 0px 0px 0px 2.5px",
    "sm": "rgb(122, 21, 18) 0px 8px 0px 0px",
    "md": "rgb(43, 14, 12) 0px 10px 0px 0px",
    "xl": "rgba(60, 6, 4, 0.45) 0px 30px 60px 0px"
  },
  "states": {
    "hover": {
      "opacity": 0.08
    },
    "focus": {
      "opacity": 0.12
    },
    "active": {
      "opacity": 0.16
    },
    "disabled": {
      "opacity": 0.38
    }
  }
};

// MUI v5 theme
export const muiTheme = {
  "palette": {
    "primary": {
      "main": "#ffc93c",
      "light": "hsl(43, 100%, 77%)",
      "dark": "hsl(43, 100%, 47%)"
    },
    "secondary": {
      "main": "#e43130",
      "light": "hsl(0, 77%, 69%)",
      "dark": "hsl(0, 77%, 39%)"
    },
    "background": {
      "default": "#fff7ee",
      "paper": "#e43130"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#2b0e0c"
    }
  },
  "typography": {
    "fontFamily": "'Poppins', sans-serif",
    "h1": {
      "fontSize": "41.6px",
      "fontWeight": "400",
      "lineHeight": "41.6px"
    },
    "h2": {
      "fontSize": "29.0304px",
      "fontWeight": "400",
      "lineHeight": "29.0304px"
    }
  },
  "shape": {
    "borderRadius": 8
  },
  "shadows": [
    "rgba(30, 142, 62, 0.25) 0px 0px 0px 3px",
    "rgb(43, 14, 12) 0px 0px 0px 2.5px",
    "rgb(43, 14, 12) 0px 4px 0px 0px",
    "rgb(43, 14, 12) 0px 5px 0px 0px",
    "rgb(43, 14, 12) 0px 6px 0px 0px"
  ]
};

export default theme;
