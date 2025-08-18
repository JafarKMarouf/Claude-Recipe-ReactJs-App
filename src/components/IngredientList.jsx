export default function IngredientList(props) {
    const ingredientListItem = props.ingredients.map((ingredient, index) => {
        return <li key={index}
                   className={`list-group-item ${props.isDarkMode ? 'list-group-item-warning' : 'list-group-item-success'} mb-3`}>{ingredient}</li>
    })
    return (
        <section>
            <div className="mb-4">
                <h3 className={`h4 ${props.isDarkMode ? 'text-warning' : 'text-success'} mb-3 fw-bold`}>
                    <i className="bi bi-basket2-fill me-2"></i>
                    Ingredients on Hand
                </h3>
                <ul className="list-group list-group-flush rounded">
                    {ingredientListItem}
                </ul>
            </div>
            {props.ingredients.length > 3 && <div
                className={`card border-0 ${!props.isDarkMode ? 'bg-gradient' : 'bg-dark'} shadow`}>
                <div className="card-body text-center p-4">
                    <div className="mb-4">
                        <h3 className={`h4 ${props.isDarkMode ? 'text-warning' : 'text-success'} mb-3 fw-bold`}>
                            <i className="bi bi-utensils me-2"></i>
                            Ready for a Recipe?
                        </h3>
                        <p className={`${props.isDarkMode ? 'text-light' : 'text-dark'} lead`}>
                            Generate a delicious recipe from your list of ingredients.
                        </p>
                    </div>

                    <button
                        className={`btn ${props.isDarkMode ? 'btn-outline-warning' : 'btn-outline-success'} btn-lg px-4 py-2 shadow-sm`}
                        onClick={props.showRecipe}
                        style={{borderRadius: '25px'}}
                    >
                        <i className="bi bi-magic me-2"></i>
                        Get a Recipe
                    </button>
                </div>
            </div>}
        </section>
    )
}