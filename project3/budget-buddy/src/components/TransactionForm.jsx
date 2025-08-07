import React, { useState } from "react";
export default function TransactionForm({ onAdd }) {
    const [form, setForm] = useState({
        description: "",
        amount: "",
        category: "General",
        method: "Cash",
        other: "",
        recurring: false,
    });
    const [errors, setErrors] = useState({});

    const categories = ["General", "Food", "Transport", "Utilities"];
    const methods = ["Cash", "Credit Card", "Debit Card", "Other"];

    const validate = () => {
        const errs = {};
        if (!form.description.trim()) errs.description = "must!";
        if (!/^[0-9]+(\.[0-9]{1,2})?$/.test(form.amount))
            errs.amount = "error";
        if (form.method === "Other" && !form.other.trim())
            errs.other = "must!";
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };
    const handleChange = (e) => {
        const { name, type, value, checked } = e.target;
        setForm((f) => ({
            ...f,
            [name]: type === "checkbox" ? checked : value,
        }));
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;
        onAdd({
            id: crypto.randomUUID(),
            description: form.description,
            amount: parseFloat(form.amount),
            category: form.category,
            method: form.method === "Other" ? form.other : form.method,
            recurring: form.recurring,
            date: new Date().toISOString(),
        });
        setForm({
            description: "",
            amount: "",
            category: "General",
            method: "Cash",
            other: "",
            recurring: false,
        });
    };

    return (
        <form className="transaction-form" onSubmit={handleSubmit} noValidate>
            <div className="transaction-form__group">
                <label htmlFor="description">description</label>
                <input
                    id="description"
                    name="description"
                    type="text"
                    value={form.description}
                    onChange={handleChange}
                />
                {errors.description && (
                    <p className="transaction-form__error">{errors.description}</p>
                )}
            </div>

            <div className="transaction-form__group">
                <label htmlFor="amount">amount (¥)</label>
                <input
                    id="amount"
                    name="amount"
                    type="text"
                    value={form.amount}
                    onChange={handleChange}
                />
                {errors.amount && (
                    <p className="transaction-form__error">{errors.amount}</p>
                )}
            </div>

            <div className="transaction-form__group">
                <label htmlFor="category">types</label>
                <select
                    id="category"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                >
                    {categories.map((c) => (
                        <option key={c} value={c}>
                            {c}
                        </option>
                    ))}
                </select>
            </div>

            <div className="transaction-form__group">
                <label htmlFor="method">payment method</label>
                <select
                    id="method"
                    name="method"
                    value={form.method}
                    onChange={handleChange}
                >
                    {methods.map((m) => (
                        <option key={m} value={m}>
                            {m}
                        </option>
                    ))}
                </select>
            </div>

            {form.method === "Other" && (
                <div className="transaction-form__group">
                    <label htmlFor="other">other method</label>
                    <input
                        id="other"
                        name="other"
                        type="text"
                        value={form.other}
                        onChange={handleChange}
                    />
                    {errors.other && (
                        <p className="transaction-form__error">{errors.other}</p>
                    )}
                </div>
            )}

            <div className="transaction-form__group">
                <label>
                    <input
                        name="recurring"
                        type="checkbox"
                        checked={form.recurring}
                        onChange={handleChange}
                    />
                    repeat every month
                </label>
            </div>

            <button type="submit" className="transaction-form__submit">
                add
            </button>
        </form>
    );
}
