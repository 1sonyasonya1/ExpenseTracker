import { useState } from "react";

export default function ExpenseForm({ categories, expenses, setExpenses }) {
    const initialErrors = {
        title: false,
        amount: false,
        category: false
    };

    const [errors, setErrors] = useState(initialErrors)

    const initialExpenses = {
        title: '',
        amount: '',
        category: ''
    }

    const [currentExpenses, setCurrentExpenses] = useState(initialExpenses);

    function handleSubmit(e) {
        e.preventDefault();
        const newErrors = validate(currentExpenses);
        setErrors(newErrors);
        const hasErrors = Object.values(newErrors).some(Boolean);
        if (hasErrors) return;

        const newExpenses = { ...currentExpenses, id: Date.now() };
        setExpenses([...expenses, newExpenses]);
        setCurrentExpenses(initialExpenses);
        setErrors(initialErrors);
    }

    function validate(expenses) {
        const newErrors = {
            title: !expenses.title.trim(),
            amount: !(expenses.amount > 0),
            category: expenses.category === '' || expenses.category === 'all'
        }

        return newErrors;
    }

    return (
        <>
            <h1>Add new expenses</h1>
            <form onSubmit={handleSubmit}>
                <label htmlFor="title">Title:
                    <input
                        id="title"
                        value={currentExpenses.title}
                        type="text"
                        placeholder="Add title..."
                        onChange={(e) => setCurrentExpenses({ ...currentExpenses, title: e.target.value })} />
                    {errors.title && <span style={{ color: 'red' }}>Enter a title</span>}
                </label>
                <label htmlFor="amount">Amount:
                    <input
                        id="amount"
                        value={currentExpenses.amount}
                        type="number"
                        min={0}
                        placeholder="Add amount..."
                        onChange={(e) => setCurrentExpenses({ ...currentExpenses, amount: Number(e.target.value.trim()) })}
                    />
                    {errors.amount && <span style={{ color: 'red' }}>Enter amount</span>}
                </label>
                <select
                    value={currentExpenses.category}
                    onChange={(e) => setCurrentExpenses({ ...currentExpenses, category: e.target.value })}>
                    <option value="all">Choose category</option>
                    {categories.map((category, index) => (
                        <option key={index} value={category}>{category}</option>
                    ))}
                </select>
                {errors.category && <span style={{ color: 'red' }}>Choose category</span>}
                <button type="submit">Add expenses</button>
            </form>
        </>

    )
}