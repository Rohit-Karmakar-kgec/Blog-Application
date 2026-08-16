import { createSlice } from "@reduxjs/toolkit";

export const lightTheme = {
  bg:           'whitesmoke',
  bgSecondary:  '#CACACA',
  bgCard:       '#FFFFFF',
  surface:      '#EDE7D9',
  border:       '#D9D0BF',
  text:         '#2C2C2C',
  textSub:      '#8C8476',
  nav:          '#FFFFFF',
  navBorder:    '#EDE7D9',
  input:        '#F5F0E8',
  inputBorder:  '#D9D0BF',
  btnPrimary:   '#267CF3',
  btnPrimaryText: '#1A1917',
  btnSecondary: '#62B6FF',
  btnSecondaryText: '#E8E2D9',
  chip:         '#EDE7D9',
  chipText:     '#3D3529',
  accent:       '#A0522D',
  accentSub:    '#C4845A',
  danger:       '#B85C5C',
};

export const darkTheme = {
  bg:           '#1A1917',
  bgSecondary:  '#2A2825',
  bgCard:       '#2A2825',
  surface:      '#2F2D2A',
  border:       '#3D3B37',
  text:         '#E8E2D9',
  textSub:      '#7A7468',
  nav:          '#232220',
  navBorder:    '#3D3B37',
  input:        '#232220',
  inputBorder:  '#3D3B37',
  btnPrimary:   '#0FA8F1',
  btnPrimaryText: '#E8E2D9',
  btnSecondary: '#4FB7F3',
  btnSecondaryText: '#1A1917',
  chip:         '#2F2D2A',
  chipText:     '#E8E2D9',
  accent:       '#C4845A',
  accentSub:    '#A0522D',
  danger:       '#C47A7A',
};

const getInitialMode = () => {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const initialMode = getInitialMode();

const initialState = {
  mode: initialMode,
  theme: initialMode === "dark" ? darkTheme : lightTheme
};

const layoutSlice = createSlice({
    name: 'layout',
    initialState,
    reducers: {
        toggleTheme: (state, action) => {
            state.mode = state.mode === 'light' ? 'dark' : 'light';
            state.theme = state.mode === 'light' ? lightTheme : darkTheme;
        }
    }
})

export const { toggleTheme } = layoutSlice.actions
export default layoutSlice.reducer