import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getLocalStorageCartItems } from "../../utils/getLocalStorageCartItems";
import { calcTotalPrice } from "../../utils/calcTotalPrice";
import { CartItem, CartSliceState } from "./types";

const initialState: CartSliceState = getLocalStorageCartItems();

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const findItem = state.items.find(
        (obj) =>
          obj.id === action.payload.id &&
          obj.type === action.payload.type &&
          obj.size === action.payload.size,
      );
      if (findItem) {
        findItem.count++;
      } else {
        state.items.push({
          ...action.payload,
          count: 1,
        });
      }
      state.totalPrice = calcTotalPrice(state.items);
    },
    removeFromCart: (state, action: PayloadAction<CartItem>) => {
      const { id, type, size } = action.payload;
      const itemToRemove = state.items.find(
        (item) => item.id === id && item.type === type && item.size === size,
      );
      if (itemToRemove) {
        state.totalPrice -= itemToRemove.price * itemToRemove.count;
      }
      state.items = state.items.filter(
        (item) => !(item.id === id && item.type === type && item.size === size),
      );
    },
    minusItem: (state, action: PayloadAction<CartItem>) => {
      const { id, type, size } = action.payload;
      const findItem = state.items.find(
        (obj) => obj.id === id && obj.type === type && obj.size === size,
      );

      if (findItem && findItem.count > 1) {
        findItem.count--;
        state.totalPrice -= findItem.price;
      } else if (findItem && findItem.count === 1) {
        state.items = state.items.filter(
          (obj) => !(obj.id === id && obj.type === type && obj.size === size),
        );
        state.totalPrice -= findItem.price;
      }
    },
    clearAll: (state) => {
      state.items = [];
      state.totalPrice = 0;
    },
  },
});

export const { addToCart, removeFromCart, clearAll, minusItem } =
  cartSlice.actions;

export default cartSlice.reducer;
