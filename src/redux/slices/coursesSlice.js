// src/redux/slices/coursesSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../api";

// --- Async Thunks ---

// Fetch all courses
export const fetchCourses = createAsyncThunk(
  "courses/fetchCourses",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.get("/courses");
      const coursesObj = {};
      res.data.forEach((c) => (coursesObj[c._id] = c));
      return coursesObj;
    } catch (err) {
      console.error("Fetch courses error:", err.response?.data || err.message);
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Fetch only the logged-in teacher's own courses (same shape as
// fetchCourses — stored in the same state.courses.courses dict — so
// EditCourse/Earnings/CourseStats work unmodified, just scoped to fewer
// courses).
export const fetchMyCourses = createAsyncThunk(
  "courses/fetchMyCourses",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.get("/courses/mine");
      const coursesObj = {};
      res.data.forEach((c) => (coursesObj[c._id] = c));
      return coursesObj;
    } catch (err) {
      console.error("Fetch my courses error:", err.response?.data || err.message);
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Save course
export const saveCourse = createAsyncThunk(
  "courses/saveCourse",
  async ({ courseKey, data }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("User not authenticated");

      const res = await API.put(`/courses/${courseKey}`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      return res.data; // updated course
    } catch (err) {
      console.error("Save course error:", err.response?.data || err.message);
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// --- Slice ---
const initialState = {
  courses: {},           // all courses
  selectedCourse: null,  // currently editing course ID
  activeView: "Course",
  selectedModuleIndex: 0,
};

const coursesSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {
    setSelectedCourse: (state, action) => {
      state.selectedCourse = action.payload;
      state.selectedModuleIndex = 0;
    },
    setActiveView: (state, action) => {
      state.activeView = action.payload;
    },
    setSelectedModuleIndex: (state, action) => {
      state.selectedModuleIndex = action.payload;
    },
    updateCourse: (state, action) => {
      const { courseKey, data } = action.payload;
      state.courses[courseKey] = data;
    },
    updateModule: (state, action) => {
      const { courseKey, moduleIndex, data } = action.payload;
      state.courses[courseKey].modules[moduleIndex] = data;
    },
    updateVideo: (state, action) => {
      const { courseKey, moduleIndex, videoIndex, data } = action.payload;
      state.courses[courseKey].modules[moduleIndex].videos[videoIndex] = data;
    },
    updatePDF: (state, action) => {
      const { courseKey, moduleIndex, pdfIndex, data } = action.payload;
      state.courses[courseKey].modules[moduleIndex].pdfs[pdfIndex] = data;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.courses = action.payload;
        state.selectedCourse = Object.keys(action.payload)[0] || null;
      })
      .addCase(fetchCourses.rejected, (_, action) => {
        console.error("Fetch courses rejected:", action.payload);
      })
      .addCase(fetchMyCourses.fulfilled, (state, action) => {
        state.courses = action.payload;
        state.selectedCourse = Object.keys(action.payload)[0] || "new";
      })
      .addCase(fetchMyCourses.rejected, (_, action) => {
        console.error("Fetch my courses rejected:", action.payload);
      })
      .addCase(saveCourse.fulfilled, (state, action) => {
        const courseKey = action.payload._id;
        state.courses[courseKey] = action.payload;
      })
      .addCase(saveCourse.rejected, (_, action) => {
        console.error("Save course rejected:", action.payload);
      });
  },
});

export const {
  setSelectedCourse,
  setActiveView,
  setSelectedModuleIndex,
  updateCourse,
  updateModule,
  updateVideo,
  updatePDF,
} = coursesSlice.actions;

export default coursesSlice.reducer;
