import { pizzaItem } from "./types";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchPizzas = createAsyncThunk<
  pizzaItem[],
  Record<string, string>
>("pizza/fetchPizzasStatus", async (params) => {
  const { currentPage, category, sortBy, order, search } = params;
  const url = `https://682f971cf504aa3c70f48637.mockapi.io/items?page=${currentPage}&limit=4&${category}&sortBy=${sortBy}&order=${order}&${search}`;
  const { data } = await axios.get<pizzaItem[]>(url);
  return data;
});
