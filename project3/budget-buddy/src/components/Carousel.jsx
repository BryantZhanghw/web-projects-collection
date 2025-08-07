import React, { useState } from "react";

export default function Carousel({ items, images }) {
    const slides = items
        ? items
        : images
            ? images.map((src) => ({ src, alt: "" }))
            : [];

    const [current, setCurrent] = useState(0);
    const len = slides.length;
    if (len === 0) return null;
    const prev = () => setCurrent((i) => (i - 1 + len) % len);
    const next = () => setCurrent((i) => (i + 1) % len);

    return (
        <div className="carousel" aria-roledescription="carousel">
            <button
                className="carousel__control carousel__control--prev"
                onClick={prev}
                aria-label="Previous slide"
            >
                ‹
            </button>
            {slides.map(({ src, alt }, i) => (
                <img
                    key={i}
                    src={src}
                    alt={alt}
                    className={`carousel__image${
                        i === current ? " carousel__image--visible" : ""
                    }`}
                />
            ))}
            <button
                className="carousel__control carousel__control--next"
                onClick={next}
                aria-label="Next slide"
            >
                ›
            </button>
        </div>
    );
}
