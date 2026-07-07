export default function ExpenseList({ expenses, setExpenses, filteredCategory }) {

    let filteredExpenses;

    if (filteredCategory === 'all') {
        filteredExpenses = expenses;
    } else {
        filteredExpenses = expenses.filter((expense) => (
            expense.category === filteredCategory
        ))
    }

    function deleteExpense(id) {
        const newExpenses = expenses.filter((expense) => (
            expense.id !== id
        ))
        setExpenses(newExpenses);
    }

    const total = filteredExpenses.reduce((sum, expense) => (
        sum + expense.amount
    ), 0)

    return (
        <>
            <h2>Expenses: </h2>
            {filteredExpenses.map((expense) => (
                <div key={expense.id}>
                    {expense.title} -- {expense.amount}$ -- {expense.category}
                    <button onClick={() => deleteExpense(expense.id)}>Delete expense</button>
                </div>
            ))}
            <h2>Total: {total}</h2>
        </>
    )
}