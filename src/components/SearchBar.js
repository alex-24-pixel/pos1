import React from "react";

function SearchBar({ setSearch }) {
    return (
        <input
            type="text"
            placeholder="Buscar producto..."
            onChange={(e) => setSearch(e.target.value)}
        />
    );
}

export default SearchBar;