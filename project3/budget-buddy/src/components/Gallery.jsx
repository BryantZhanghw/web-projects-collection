import React, { useState } from "react";
export default function Gallery({ items }) {
    const [filter, setFilter] = useState("all");
    const [sortAsc, setSortAsc] = useState(true);

    const categories = Array.from(new Set(items.map((i) => i.category)));
    const filtered = items.filter((i) => filter === "all" || i.category === filter);
    const sorted = filtered.sort((a, b) =>
        sortAsc ? a.amount - b.amount : b.amount - a.amount
    );

    return (
        <div className="gallery">
            <div className="gallery__controls">
                <label>
                    types：
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="gallery__select"
                    >
                        <option value="all">all</option>
                        {categories.map((c) => (
                            <option key={c} value={c}>
                                {c}
                            </option>
                        ))}
                    </select>
                </label>
                <button
                    className="gallery__sort"
                    onClick={() => setSortAsc(!sortAsc)}
                >
                    money {sortAsc ? "↑" : "↓"}
                </button>
            </div>
            <ul className="gallery__list">
                {sorted.map((i) => (
                    <li key={i.id} className="gallery__item">
                        <p className="gallery__desc">{i.description}</p>
                        <p className="gallery__cat">{i.category}</p>
                        <p className="gallery__amt">¥ {i.amount}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}
