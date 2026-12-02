import React, { useContext, useState } from "react";
import noImg from "../assets/noImage.jpg";
import { CartContext } from "../context/CartContext";
import { addToCart } from "../utils";
import { MyMessage } from "./MyMessage";

const ProductCard = ({ data, showCategory = false }) => {
	const { refreshCart } = useContext(CartContext);

	const [message, setMessage] = useState("");
	const [error, setError] = useState(false);

	const handleAddToCart = async () => {
		try {
			const resp = await addToCart(data.id, 1);
			setMessage(resp.msg);
			setError(false);
			refreshCart();
		} catch (error) {
			setMessage(
				error.response?.data?.msg || "Hiba történt a hozzáadáskor!"
			);
			setError(true);
		}
	};

	return (
		<div className="card rounded-xl bg-white text-gray-900 shadow-sm">
			<figure className="h-44 px-4 pt-2">
				<img
					className="h-full w-full object-contain"
					src={data.thumbnail}
					alt={data.title}
					onError={(e) => (e.target.src = noImg)}
				/>
			</figure>
			<div className="card-body gap-2 p-6">
				<div className="flex items-center justify-between gap-3">
					<h2 className="min-w-0 text-xl font-semibold leading-snug">
						{data.title}
					</h2>
					<span className="max-w-24 shrink-0 text-sm font-semibold text-gray-900">
						{data.brand}
					</span>
				</div>
				{showCategory && (
					<span className="text-xs text-pink-500">{data.category_name}</span>
				)}
				<p className="line-clamp-4 text-sm">{data.description}</p>
				<div className="flex items-center justify-between">
					<span>
						Price: <strong>{data.price}$</strong>
					</span>
					<span className="text-sm text-gray-900">
						Rating: <strong>{data.rating}</strong>
					</span>
				</div>
				<div className="card-actions mt-2 justify-end">
					<button
						className="btn border-none bg-indigo-700 px-4 text-white shadow-md hover:bg-indigo-800"
						onClick={handleAddToCart}
					>
						Kosárba
					</button>
				</div>
				{message && (
					<MyMessage {...{ message, error, setMessage }} />
				)}
			</div>
		</div>
	);
};

export default ProductCard;
