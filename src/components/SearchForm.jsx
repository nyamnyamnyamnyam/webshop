import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { MdClearAll } from "react-icons/md";

// onSearch(term): keresés indítása a backend végponttal
// onClear(): keresés eredményének törlése, újra az összes termék
const SearchForm = ({ onSearch, onClear, hasResult }) => {
	const [search, setSearch] = useState("");
	const isEmpty = search.trim() === "";

	const handleSubmit = (e) => {
		e.preventDefault();
		// üres stringre nem indítunk keresést
		if (isEmpty) return;
		onSearch(search.trim());
	};

	const handleClearSearch = () => {
		setSearch("");
		onClear();
	};

	return (
		<form className="flex items-center justify-center gap-2" onSubmit={handleSubmit}>
			<label className="input w-full max-w-md rounded-full border-gray-300 bg-white text-gray-900 shadow-sm">
				<input
					type="text"
					className="grow text-gray-900 placeholder:text-gray-400"
					placeholder="Search by name or brand"
					value={search}
					onChange={(e) => setSearch(e.target.value)}
				/>
				<button
					type="submit"
					title="Keresés"
					disabled={isEmpty}
					className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
				>
					<FaSearch className="text-gray-700" />
				</button>
			</label>
			{(search || hasResult) && (
				<button
					type="button"
					title="Keresés törlése"
					className="btn btn-ghost"
					onClick={handleClearSearch}
				>
					<MdClearAll size={18} className="text-red-600" />
				</button>
			)}
		</form>
	);
};

export default SearchForm;
