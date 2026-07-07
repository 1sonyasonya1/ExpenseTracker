import { useState } from "react";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";
import CategoriesFilter from "./CategoriesFilter";

export default function ExpenseTracker() {
    const categories = ['foods', 'health', 'transport', 'education', 'other', 'hobbies']
    const [expenses, setExpenses] = useState([]);
    const [filteredCategory, setFilteredCategory] = useState('all');


    return (
        <>
            <ExpenseForm expenses={expenses} setExpenses={setExpenses} categories={categories} />
            <CategoriesFilter categories={categories} setFilteredCategory={setFilteredCategory} />
            <ExpenseList expenses={expenses} setExpenses={setExpenses} filteredCategory={filteredCategory} />
        </>
    )
}