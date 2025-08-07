import React, { useState } from "react";
import TransactionForm from "../components/TransactionForm";

export default function Transactions() {
    const [transactions, setTransactions] = useState([]);
    const handleAdd = (t) => {
        setTransactions((prev) => [t, ...prev]);
    };
    return (
        <section>
            <h2 className="mb-4">accounts</h2>
            <TransactionForm onAdd={handleAdd} />
            {transactions.length === 0 ? (
                <p className="opacity-70 mt-4">no information</p>
            ) : (
                <ul className="mt-4 container">
                    {transactions.map((t) => (
                        <li key={t.id} className="transaction-item mb-2">
                            <strong>{t.description}</strong> — ¥ {t.amount}
                            <span className="opacity-70">
                {" "}
                                （{t.category} · {t.method} ·{" "}
                                {new Date(t.date).toLocaleDateString()}）
              </span>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}
