import React, { useState } from "react";

export default function Accordion({ items }) {
    const [openId, setOpenId] = useState(null);

    return (
        <div className="accordion">
            {items.map(({ id, title, body }) => (
                <section key={id} className="accordion__item">
                    <h3 className="accordion__header">
                        <button
                            className="accordion__button"
                            aria-expanded={openId === id}
                            onClick={() => setOpenId(openId === id ? null : id)}
                        >
                            {title}
                            <span className="accordion__icon" aria-hidden="true">
                {openId === id ? "▾" : "▸"}
              </span>
                        </button>
                    </h3>
                    {openId === id && (
                        <div className="accordion__panel" id={`${id}-panel`}>
                            {body}
                        </div>
                    )}
                </section>
            ))}
        </div>
    );
}
