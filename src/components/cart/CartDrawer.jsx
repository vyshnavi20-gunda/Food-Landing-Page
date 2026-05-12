import { useCart } from "../../context/CartContext";

const CartDrawer = () => {

    const {
        cart,
        removeFromCart
    } = useCart();

    return (
        <div className="fixed right-0 top-0 w-80 h-screen bg-black p-5 overflow-y-auto">

            <h1 className="text-3xl font-bold mb-5">
                Cart
            </h1>

            {cart.map((item) => (
                <div
                    key={item.id}
                    className="bg-[#1a1a1a] p-4 rounded-xl mb-4"
                >
                    <h2>{item.name}</h2>

                    <p>₹{item.price}</p>

                    <button
                        onClick={() => removeFromCart(item.id)}
                        className="bg-red-500 px-3 py-1 rounded mt-3"
                    >
                        Remove
                    </button>
                </div>
            ))}

        </div>
    );
};

export default CartDrawer;