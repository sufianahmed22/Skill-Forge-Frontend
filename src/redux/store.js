// src/redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import coursesReducer from './slices/coursesSlice';
import usersReducer from './slices/usersSlice';
import uiReducer from './slices/uiSlice';
import authReducer from './slices/authSlice';
import paymentReducer from "./slices/paymentSlice";

const store = configureStore({
  reducer: {
    courses: coursesReducer,
    users: usersReducer,
    ui: uiReducer,
    auth: authReducer,
    payment: paymentReducer,
  },
});


export default store;
