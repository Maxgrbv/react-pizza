import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../redux/cart/slice";
import { Link } from "react-router-dom";
import { RootState } from "../../redux/store";
import { CartItem } from "../../redux/cart/types";

type PizzaBlockProps = {
  id: string;
  title: string;
  price: number;
  imageUrl: string;
  sizes: number[];
  types: number[];
};

export function PizzaBlock({
  id,
  title,
  price,
  imageUrl,
  sizes,
  types,
}: PizzaBlockProps) {
  const dispatch = useDispatch();
  const [activeType, setActiveType] = React.useState(0);
  const [activeSize, setActiveSize] = React.useState(0);
  const pizzaTypeNames = ["Тонкое", "Традиционное"];

  const addedCount = useSelector((state: RootState) =>
    state.cart.items
      .filter((obj) => obj.id === id)
      .reduce((sum, item) => sum + item.count, 0),
  );

  const onAddClick = () => {
    const pizzaItem: CartItem = {
      id,
      title,
      price,
      imageUrl,
      type: pizzaTypeNames[activeType],
      size: sizes[activeSize],
      count: 0,
    };
    dispatch(addToCart(pizzaItem));
  };

  return (
    <div className={"pizza-block-wrapper"}>
      <div className="pizza-block">
        <Link to={`/pizza/${id}`}>
          <img className="pizza-block__image" src={imageUrl} alt="Pizza" />
        </Link>
        <h4 className="pizza-block__title">{title}</h4>
        <div className="pizza-block__selector">
          <ul>
            {types.map((i) => (
              <li
                key={i}
                className={activeType === i ? "active" : ""}
                onClick={() => setActiveType(i)}
              >
                {pizzaTypeNames[i]}
              </li>
            ))}
          </ul>
          <ul>
            {sizes.map((size, index) => (
              <li
                key={size}
                className={activeSize === index ? "active" : ""}
                onClick={() => setActiveSize(index)}
              >
                {size}
              </li>
            ))}
          </ul>
        </div>
        <div className="pizza-block__bottom">
          <div className="pizza-block__price">от {price} ₽</div>
          <button
            onClick={onAddClick}
            className="button button--outline button--add"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10.8 4.8H7.2V1.2C7.2 0.5373 6.6627 0 6 0C5.3373 0 4.8 0.5373 4.8 1.2V4.8H1.2C0.5373 4.8 0 5.3373 0 6C0 6.6627 0.5373 7.2 1.2 7.2H4.8V10.8C4.8 11.4627 5.3373 12 6 12C6.6627 12 7.2 11.4627 7.2 10.8V7.2H10.8C11.4627 7.2 12 6.6627 12 6C12 5.3373 11.4627 4.8 10.8 4.8Z"
                fill="white"
              />
            </svg>
            <span>Добавить</span>
            {addedCount > 0 && <i>{addedCount}</i>}
          </button>
        </div>
      </div>
    </div>
  );
}
