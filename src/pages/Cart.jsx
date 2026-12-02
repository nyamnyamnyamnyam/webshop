import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { updateCartQty, removeFromCart, clearCart } from "../utils";
import { FiX, FiArrowRight } from "react-icons/fi";
import noImg from "../assets/noImage.jpg";
import { FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router";
import { MyMessage } from "../components/MyMessage";

export const Cart = () => {
  const { cart, refreshCart } = useContext(CartContext);
  const [ordered, setOrdered] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  // programból történő navigálás
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // minden szerver oldali üzenetet a MyMessage jelenít meg
  const handleRequest = async (request) => {
    try {
      const data = await request();
      setMessage(data.msg);
      setError(false);
      // Frissítjük a Contextben tárolt kosarat
      refreshCart();
    } catch (error) {
      setMessage(error.response?.data?.msg || "Hiba történt a módosításkor!");
      setError(true);
    }
  };

  const changeQty = (id, qty) => handleRequest(() => updateCartQty(id, qty));

  const remove = (id) => handleRequest(() => removeFromCart(id));

  const checkout = async () => {
    await clearCart();
    await refreshCart();
    setOrdered(true);
  };


  if (ordered) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-6rem)]">
        <p className="text-center text-green-600 text-5xl font-bold">
          Köszönjük a rendelést!
        </p>
      </div>
    );
  }

if (cart.length === 0) {
    return (
      <div className="mt-12 flex flex-col items-center gap-2">
        <p className="text-center text-3xl text-green-500 font-bold">A kosár üres</p>
        {message && <MyMessage {...{ message, error, setMessage }} />}
      </div>
    );
  }



  return (
    <section className="bg-gray-100 py-12">
      <div className="mx-auto max-w-2xl bg-white px-4 py-6 shadow sm:px-8 sm:py-10">
        <h1 className="text-center font-bold text-5xl text-gray-950 p-4">Kosár</h1>
        <ul className="divide-y divide-gray-100">
          {cart.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-3 py-6 sm:flex-row sm:gap-5"
            >
              <img
                className="h-24 w-24 shrink-0 rounded-lg bg-gray-100 object-contain"
                src={item.thumbnail || noImg}
                alt={item.title}
                onError={(e) => (e.target.src = noImg)}
              />

              <div className="relative flex flex-1 flex-col justify-between sm:flex-row">
                <div className="pr-8 sm:pr-5">
                  <p className="text-base font-semibold text-gray-900">
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm text-gray-400">
                    {item.brand}
                  </p>
                </div>

                <div className="mt-4 flex items-start justify-between gap-8 sm:mt-0">
                  <div className="flex h-8 items-stretch text-gray-600">
                    <button
                      className="rounded-l-md bg-gray-200 px-4 transition hover:bg-black hover:text-white"
                      onClick={() => changeQty(item.id, -1)}
                    >
                      -
                    </button>
                    <span className="flex items-center bg-gray-100 px-4 text-xs">
                      {item.quantity}
                    </span>
                    <button
                      className="rounded-r-md bg-gray-200 px-4 transition hover:bg-black hover:text-white"
                      onClick={() => changeQty(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                  <p className="w-20 shrink-0 text-right text-base font-semibold text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>

                <button
                  className="absolute top-0 right-0 p-2 text-gray-500 hover:text-gray-900 sm:top-auto sm:bottom-0"
                  onClick={() => remove(item.id)}
                >
                  <FiX size={20} />
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-6">
          <p className="text-sm font-medium text-gray-900">Total</p>
          <p className="text-2xl font-semibold text-gray-900">
            <span className="text-xs font-normal text-gray-400">USD</span>{" "}
            {total.toFixed(2)}
          </p>
        </div>
        
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            className="group inline-flex w-full items-center justify-center rounded-md bg-gray-900 px-6 py-4 text-lg font-semibold text-white transition-all hover:bg-gray-800"
            onClick={() => navigate("/products")}
          >
            <FiArrowLeft className="mr-4 h-6 w-6 transition-all group-hover:mr-8" />
            Vásárlás folytatása
          </button>
          <button
            className="group inline-flex w-full items-center justify-center rounded-md bg-gray-900 px-6 py-4 text-lg font-semibold text-white transition-all hover:bg-gray-800"
            onClick={checkout}
          >
            Megrendelés
            <FiArrowRight className="ml-4 h-6 w-6 transition-all group-hover:ml-8" />
          </button>
        </div>
        <div className="pt-3 font-bold text-center text-xl">
          {message && <MyMessage {...{ message, error, setMessage }} />}
        </div>
        
      </div>
    </section>
  );
};
