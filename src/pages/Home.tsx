import React from "react";
import { useSelector } from "react-redux";
import { useAppDispatch } from "../redux/store";
import { filterSelector } from "../redux/filter/selectors";
import { pizzaSelector } from "../redux/pizza/selectors";
import { setCategoryId, setCurrentPage } from "../redux/filter/slice";
import { fetchPizzas } from "../redux/pizza/asyncActions";
import {
  Pagination,
  Categories,
  Sort,
  PizzaBlock,
  PizzaBlockSkeleton,
} from "../components";

export function Home() {
  const dispatch = useAppDispatch();
  const { activeCategoryId, sort, currentPage, searchValue } =
    useSelector(filterSelector);
  const { items, status } = useSelector(pizzaSelector);

  const onChangeCategory = React.useCallback(
    (id: number) => {
      console.log(id);
      dispatch(setCategoryId(id));
    },
    [dispatch],
  );

  const onChangePage = (page: number) => {
    dispatch(setCurrentPage(page));
  };

  const getPizzas = React.useCallback(async () => {
    const category = activeCategoryId > 0 ? `category=${activeCategoryId}` : "";
    const sortBy = sort.sortProperty.replace("-", "");
    const order = sort.sortProperty.includes("-") ? "desc" : "asc";
    const search = searchValue ? `title=${searchValue}` : "";

    await dispatch(
      fetchPizzas({
        currentPage: String(currentPage),
        category,
        sortBy,
        order,
        search,
      }),
    );

    window.scrollTo(0, 0);
  }, [dispatch, activeCategoryId, sort.sortProperty, searchValue, currentPage]);

  React.useEffect(() => {
    (async () => {
      try {
        await getPizzas();
      } catch (err) {
        console.error("Ошибка загрузки пицц", err);
      }
    })();
  }, [getPizzas]);

  const pizzas = items.map((pizza: any) => (
    <PizzaBlock key={pizza.id} {...pizza} />
  ));
  const skeletons = [...new Array(6)].map((_, index) => (
    <PizzaBlockSkeleton key={index} />
  ));

  return (
    <div className="container">
      {status === "error" ? (
        <div className="content__notfound">
          <p>Пицца 404 😕</p>
          <p>Попробуйте поискать другую пиццу</p>
        </div>
      ) : (
        <>
          <div className="content__top">
            <Categories
              value={activeCategoryId}
              onChangeCategory={onChangeCategory}
            />
            <Sort value={sort} />
          </div>
          <h2 className="content__title">Все пиццы</h2>
          <div className="content__items">
            {status === "loading" ? skeletons : pizzas}
          </div>
          <Pagination currentPage={currentPage} onChangePage={onChangePage} />
        </>
      )}
    </div>
  );
}
