// src/redux/slices/uiSlice.js
import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    activeView: 'Course',
    selectedCourse: '',
    selectedModuleIndex: 0,
  },
  reducers: {
    setActiveView: (state, action) => {
      state.activeView = action.payload;
    },
    setSelectedCourse: (state, action) => {
      state.selectedCourse = action.payload;
    },
    setSelectedModuleIndex: (state, action) => {
      state.selectedModuleIndex = action.payload;
    },
  },
});

export const {
  setActiveView,
  setSelectedCourse,
  setSelectedModuleIndex,
} = uiSlice.actions;

export default uiSlice.reducer;
