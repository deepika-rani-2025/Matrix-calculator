import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  rows: 1,
  cols: 1,
  matrices: []
};

const matrixSlice = createSlice({
  name: 'matrix',
  initialState,
  reducers: {
    setRows(state, action) {
      state.rows = action.payload;
    },
    setCols(state, action) {
      state.cols = action.payload;
    },
    generateMatrices(state) {
      const { rows, cols } = state;
      const sum = Array.from({ length: rows }, (_, i) =>
        Array.from({ length: cols }, (_, j) => i + j)
      );
      const product = Array.from({ length: rows }, (_, i) =>
        Array.from({ length: cols }, (_, j) => i * j)
      );
      state.matrices = [{ sum, product }];
    },
    addMatrices(state) {
      const { rows, cols } = state;
      const sum = Array.from({ length: rows }, (_, i) =>
        Array.from({ length: cols }, (_, j) => i + j)
      );
      const product = Array.from({ length: rows }, (_, i) =>
        Array.from({ length: cols }, (_, j) => i * j)
      );
      state.matrices.push({ sum, product });
    }
  }
});

export const { setRows, setCols, generateMatrices, addMatrices } = matrixSlice.actions;
export default matrixSlice.reducer;