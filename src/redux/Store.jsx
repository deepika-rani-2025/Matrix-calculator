import { configureStore } from '@reduxjs/toolkit';
import matrixReducer from './Slice';

const store = configureStore({
  reducer: {
    matrix: matrixReducer
  }
});

export default store;

