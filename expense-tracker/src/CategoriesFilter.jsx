export default function CategoriesFilter({ categories, setFilteredCategory }) {


    function chooseCategory(e) {
        setFilteredCategory(e.target.value);
    }

    return (
        <>
            <select onChange={chooseCategory}>
                <option value="all">Filter by category</option>
                {categories.map((category, index) => (
                    <option key={index} value={category}>{category}</option>
                ))}
            </select>
        </>
    )
}