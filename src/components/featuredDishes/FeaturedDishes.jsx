import { useEffect, useState } from "react";

import "./FeaturedDishes.css";

import DishCard from "./DishCard";

import { fetchDishes } from "../../services/api";

function FeaturedDishes() {
    const [dishes, setDishes] = useState([]);

    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        fetchDishes()
            .then((data) => {
                console.log(data);

                setDishes(data);
            })
            .catch((error) => console.log(error));
    }, []);

    const addToCart = (dish) => {
        setCartItems([...cartItems, dish]);
    };

    const removeFromCart = () => {
        if (cartItems.length > 0) {
            setCartItems(cartItems.slice(0, -1));
        }
    };

    return (
        <section id="menu" className="featured">
            <h1>Featured Dishes</h1>

            <h2>Cart Items: {cartItems.length}</h2>

            <div className="cart-buttons">
                <button onClick={removeFromCart}>
                    Remove From Cart
                </button>
            </div>

            <div className="dish-grid">
                {Array.isArray(dishes) &&
                    dishes.map((dish, index) => (
                        <DishCard
                            key={index}
                            dish={dish}
                            addToCart={addToCart}
                        />
                    ))}
            </div>
        </section>
    );
}

export default FeaturedDishes;