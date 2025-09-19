import { createSlice } from "@reduxjs/toolkit";
import { pizzaSliceState, Status } from "./types";
import { fetchPizzas } from "./asyncActions";

const initialState: pizzaSliceState = {
  items: [],
  status: Status.IDLE,
};

const pizzaSlice = createSlice({
  name: "pizza",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchPizzas.pending, (state) => {
      console.log("Fetching pizzas...");
      state.status = Status.LOADING;
      state.items = [];
    });
    builder.addCase(fetchPizzas.fulfilled, (state, action) => {
      console.log("fulfilled payload", action.payload);
      state.items = action.payload;
      state.status = Status.SUCCESS;
    });
    builder.addCase(fetchPizzas.rejected, (state, action) => {
      console.warn("Rejected fetchPizzas", action.error);
      state.status = Status.ERROR;
      state.items = [];
    });
  },
});

export default pizzaSlice.reducer;
