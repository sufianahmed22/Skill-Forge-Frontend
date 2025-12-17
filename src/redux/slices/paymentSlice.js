// src/redux/slices/paymentSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../api";

// Purchase a course
export const purchaseCourse = createAsyncThunk(
  "payment/purchaseCourse",
  async ({ courseId, cardNumber, expiry, cvc }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      const res = await API.post(
        "/payment/purchase",
        { courseId, cardNumber, expiry, cvc },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return res.data; // { purchasedCourses, courseId, message }
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

const paymentSlice = createSlice({
  name: "payment",
  initialState: {
    loading: false,
    error: null,
    success: null,
  },
  reducers: {
    resetPaymentState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(purchaseCourse.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(purchaseCourse.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload.message;

        // Update currentUser's purchasedCourses in localStorage
        const storedUser = JSON.parse(localStorage.getItem("currentUser"));
        if (storedUser) {
          storedUser.purchasedCourses = action.payload.purchasedCourses;
          localStorage.setItem("currentUser", JSON.stringify(storedUser));
        }
      })
      .addCase(purchaseCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetPaymentState } = paymentSlice.actions;
export default paymentSlice.reducer;
