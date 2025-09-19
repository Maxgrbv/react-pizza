import React from "react";
import { useDispatch } from "react-redux";
import { addToCart, minusItem, removeFromCart } from "../../redux/cart/slice";
import { CartItem as cartItemType } from "../../redux/cart/types";

type CartItemProps = {
  id: string;
  title: string;
  price: number;
  imageUrl: string;
  size: number;
  type: string;
  count: number;
};

export function CartItem({
  id,
  title,
  price,
  imageUrl,
  size,
  type,
  count,
}: CartItemProps) {
  const dispatch = useDispatch();

  const onClickPlus = () => {
    dispatch(addToCart({ id, price, type, size } as cartItemType));
  };

  const onClickMinus = () => {
    dispatch(minusItem({ id, price, type, size } as cartItemType));
  };

  const onClickRemove = () => {
    if (window.confirm("Удалить все пиццы?")) {
      dispatch(removeFromCart({ id, type, size, price } as cartItemType));
    }
  };

  return (
    <div>
      <div className="cart__item">
        <div className="cart__item-img">
          <img className="pizza-block__image" src={imageUrl} alt="Pizza" />
        </div>
        <div className="cart__item-info">
          <h3>{title}</h3>
          <p>
            {type}, {size} см.
          </p>
        </div>
        <div className="cart__item-count">
          <div
            onClick={onClickMinus}
            className="button button--outline button--circle cart__item-count-minus"
          >
            -
          </div>
          <b>{count}</b>
          <div
            onClick={onClickPlus}
            className="button button--outline button--circle cart__item-count-plus"
          >
            +
          </div>
        </div>
        <div className="cart__item-price">
          <b>{price * count} ₽</b>
        </div>
        <div onClick={onClickRemove} className="cart__item-remove">
          <div className="button button--outline button--circle">X</div>
        </div>
      </div>
    </div>
  );
}
