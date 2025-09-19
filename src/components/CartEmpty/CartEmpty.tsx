import React from "react";

import cartEmptyImg from "../../assets/img/empty-cart.png";
import { Link } from "react-router-dom";

export function CartEmpty() {
  return (
    <div className="cart cart--empty">
      <h2>
        В корзине пусто <span>😕</span>
      </h2>
      <p>
        Вероятней всего, вы ещё не выбрали пиццу.
        <br />
        Для того, чтобы заказать пиццу, перейдите на главную страницу.
      </p>
      <img src={cartEmptyImg} alt="Empty cart" />
      <Link className="button button--black" to="/">
        <span>Вернуться назад</span>
      </Link>
    </div>
  );
}
