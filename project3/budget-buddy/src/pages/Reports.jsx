import React, { useState } from "react";
import Accordion from "../components/Accordion";
import Gallery from "../components/Gallery";
export default function Reports() {
    const transactions = [
        { id: 1, description: "Lunch", amount: 40, category: "Food" },
        { id: 2, description: "Bus Fare", amount: 20, category: "Transport" },
        { id: 3, description: "Electricity Bill", amount: 120, category: "Utilities" },
        { id: 4, description: "Coffee", amount: 15, category: "Food" },
    ];
    const faqItems = [
        {
            id: "faq1",
            title: "How do I export my reports?",
            body: <p>Click the “Export” button in the top right and choose CSV to download.</p>,
        },
        {
            id: "faq2",
            title: "How can I set a budget?",
            body: <p>Go to the Settings page, enter your budget amount, and the app will send reminders.</p>,
        },
    ];
    const [activeTab, setActiveTab] = useState("overview");
    return (
        <section>
            <h2 className="mb-4">Reports</h2>

            <div className="tabs mb-4">
                <button
                    className={`tab${activeTab === "overview" ? " active" : ""}`}
                    onClick={() => setActiveTab("overview")}
                >
                    Overview
                </button>
                <button
                    className={`tab${activeTab === "gallery" ? " active" : ""}`}
                    onClick={() => setActiveTab("gallery")}
                >
                    Gallery
                </button>
            </div>

            {activeTab === "overview" && (
                <Accordion items={faqItems} />
            )}

            {activeTab === "gallery" && (
                <Gallery items={transactions} />
            )}
        </section>
    );
}
