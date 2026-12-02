import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getProducts, searchProducts } from "../utils";
import ProductCard from "../components/ProductCard";
import SearchForm from "../components/SearchForm";

const Products = () => {
	const { categId } = useParams();
	const [products, setProducts] = useState([]);
	// null = nincs aktív keresés, tömb = a keresés eredménye
	const [searchResult, setSearchResult] = useState(null);
	const [searchError, setSearchError] = useState("");

	useEffect(() => {
		getProducts(categId).then((data) => setProducts(data ?? []));
	}, [categId]);

	const handleSearch = async (term) => {
		try {
			setSearchError("");
			setSearchResult(await searchProducts(term));
		} catch (error) {
			console.log(error);
			setSearchResult([]);
			setSearchError("Hiba történt a keresés közben!");
		}
	};

	const handleClear = () => {
		setSearchResult(null);
		setSearchError("");
	};

	const shownProducts = searchResult ?? products;

	return (
		<div className="min-h-screen bg-slate-200 px-6 py-4">
			{categId ? (
				<h1 className="mb-3 text-center text-xl text-gray-900">
					<strong className="uppercase">
						{products[0]?.category_name ?? ""}
					</strong>
					<span> kategória termékei</span>
				</h1>
			) : (
				<div className="flex flex-col gap-3">
					<h1 className="text-center text-xl font-semibold text-gray-900">
						Összes termék
					</h1>
					<SearchForm
						onSearch={handleSearch}
						onClear={handleClear}
						hasResult={searchResult !== null}
					/>
				</div>
			)}

			{searchResult && searchResult.length === 0 && (
				<p className="mt-8 text-center text-2xl text-pink-500">
					{searchError || "Nincs találat!"}
				</p>
			)}

			<div className="grid grid-cols-1 gap-5 py-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
				{shownProducts.map((p) => (
					// a kategória neve csak az "Összes termék" oldalon jelenik meg a kártyán
					<ProductCard data={p} key={p.id} showCategory={!categId} />
				))}
			</div>
		</div>
	);
};

export default Products;
