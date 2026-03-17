import { configureStore, createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name: "contador",
  initialState: { valor: 0 },
  reducers: {
    inc: s => { s.valor++ },
    dec: s => { s.valor-- },
    reset: s => { s.valor = 0 }
  }
});

export const { inc, dec, reset } = slice.actions;

export const store = configureStore({
  reducer: { contador: slice.reducer }
});