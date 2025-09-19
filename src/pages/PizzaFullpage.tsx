import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function PizzaFullpage() {
  const [pizza, setPizza] = useState<{
    imageUrl: string;
    title: string;
    description: string;
    price: number;
  }>();
  const { id } = useParams();
  const navigate = useNavigate();

  React.useEffect(() => {
    (async function fetchPizza() {
      try {
        const { data } = await axios.get(
          `https://682f971cf504aa3c70f48637.mockapi.io/items/${id}`,
        );
        setPizza(data);
      } catch (error) {
        alert("Не удалось найти пицу. Переходим на главную страницу.");
        navigate("/");
      }
    })();
  }, [id, navigate]);

  if (!pizza) {
    return <div className="container">Загружаем пицу...</div>;
  }

  return (
    <div className="container">
      <img src={pizza.imageUrl} alt={pizza.title} />
      <h2>{pizza.title}</h2>
      <h3>{pizza.description}</h3>
      <h4>{pizza.price} ₽</h4>
      <Link to={`/`}>
        <button className="button button--outline button--add">
          <span>Назад</span>
        </button>
      </Link>
    </div>
  );
}

export default PizzaFullpage;
