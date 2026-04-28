// src/styles/themes.ts
export const lightTheme = {
  colors: {
    background: '#ffffff',
    text: '#1a1a1a',
    primary: '#007bff',
    border: '#dee2e6',
    cardBg: '#f8f9fa',
    postBg: '#ffffff'
  }
};

export const darkTheme = {
  colors: {
    background: '#1a1a1a',
    text: '#ffffff',
    primary: '#0d6efd',
    border: '#2c2c2c',
    cardBg: '#2d2d2d',
    postBg: '#363636'
  }
};

export type Theme = typeof lightTheme;