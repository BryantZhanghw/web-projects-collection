import React from "react";
import Carousel from "../components/Carousel";
import Card from "../components/Card";
import hero1 from "../assets/hero-1.jpg";
import hero2 from "../assets/hero-2.jpg";
import hero3 from "../assets/hero-3.jpg";

export default function Dashboard() {
    const cards = [
        { id: 1, title: "month income", amount: 20000 },
        { id: 2, title: "month expenses", amount: 10000 },
        { id: 3, title: "disposal income", amount: 10000 },
    ];

    return (
        <section>
            <h2 className="mb-4">Dashboard</h2>
            <Carousel images={[hero1, hero2, hero3]} />
            <div className="grid-3 mb-4">
                {cards.map((c) => (
                    <Card key={c.id} {...c} />
                ))}
            </div>

            <p className="opacity-70">
                Shows an overview of your income and expenses for the month. Click to view financial reminders or add new records on the "accounts" page
            </p>
        </section>
    );
}
