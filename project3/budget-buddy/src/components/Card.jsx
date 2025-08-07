import React from "react";
export default function Card({ icon, title, amount }) {
    return (
        <article className="card">
            <span className="card__icon" aria-hidden="true">{icon}</span>
            <div className="card__content">
                <h3 className="card__title">{title}</h3>
                <p className="card__amount">¥ {amount}</p>
            </div>
        </article>
    );
}
