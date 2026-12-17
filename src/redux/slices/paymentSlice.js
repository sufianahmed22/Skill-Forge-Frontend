// src/redux/slices/paymentSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../api";

// Starts a Stripe Checkout session for a one-time course purchase and
// returns the hosted checkout URL to redirect the browser to.
export const startCourseCheckout = createAsyncThunk(
  "payment/startCourseCheckout",
  async ({ courseId }, { rejectWithValue }) => {
    try {
      const res = await API.post("/payment/create-checkout-session", {
        type: "course",
        courseId,
      });
      return res.data; // { url }
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// Starts a Stripe Checkout session for a subscription plan ('monthly' | 'annual').
export const startSubscriptionCheckout = createAsyncThunk(
  "payment/startSubscriptionCheckout",
  async ({ plan }, { rejectWithValue }) => {
    try {
      const res = await API.post("/payment/create-checkout-session", {
        type: "subscription",
        plan,
      });
      return res.data; // { url }
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// Opens Stripe's hosted billing portal for an already-subscribed user.
export const openBillingPortal = createAsyncThunk(
  "payment/openBillingPortal",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.post("/payment/create-portal-session");
      return res.data; // { url }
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
  },
  reducers: {
    resetPaymentState: (state) => {
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    const pending = (state) => {
      state.loading = true;
      state.error = null;
    };
    const rejected = (state, action) => {
      state.loading = false;
      state.error = action.payload;
    };

    builder
      .addCase(startCourseCheckout.pending, pending)
      .addCase(startCourseCheckout.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(startCourseCheckout.rejected, rejected)
      .addCase(startSubscriptionCheckout.pending, pending)
      .addCase(startSubscriptionCheckout.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(startSubscriptionCheckout.rejected, rejected)
      .addCase(openBillingPortal.pending, pending)
      .addCase(openBillingPortal.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(openBillingPortal.rejected, rejected);
  },
});

export const { resetPaymentState } = paymentSlice.actions;
export default paymentSlice.reducer;
