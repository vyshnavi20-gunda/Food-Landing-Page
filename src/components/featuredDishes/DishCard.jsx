import "./DishCard.css";

function DishCard({ dish, addToCart }) {
    return (
        <div className="dish-card">
            <img
                src={dish.image}
                alt={dish.food_name}
                className="dish-image"
            />

            <div className="dish-content">
                <h2>{dish.food_name}</h2>

                <p>{dish.description}</p>

                <div className="dish-footer">
                    <span className="price">
                        ₹{dish.price || 299}
                    </span>

                    <button onClick={() => addToCart(dish)}>
                        Add To Cart
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DishCard;