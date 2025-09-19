import { CartItem } from "../redux/cart/types";

function calcTotalPrice(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.price * item.count, 0);
}

export { calcTotalPrice };
