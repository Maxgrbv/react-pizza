import { calcTotalPrice } from "./calcTotalPrice";
import { CartItem, CartSliceState } from "../redux/cart/types";

function getLocalStorageCartItems(): CartSliceState {
  const data = localStorage.getItem("cartItems");
  const items: CartItem[] = data ? JSON.parse(data) : [];
  const totalPrice = calcTotalPrice(items);

  return {
    items,
    totalPrice,
  };
}

export { getLocalStorageCartItems };
