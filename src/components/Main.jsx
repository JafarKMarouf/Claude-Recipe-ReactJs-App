import Button from "./Button.jsx";
import {useState} from "react";
import Recipe from "./Recipe.jsx";

export default function Main() {
    const [ingredients, setIngredients] = useState(['All-purpose flour or bread flour', 'Active' + ' dry yeast or instant yeast', 'Olive oil', 'Salt']);
    const [recipeShown, setRecipeShown] = useState(false);
    const ingredientListItem = ingredients.map((ingredient, index) => {
        return <li key={index}
                   className='list-group-item list-group-item-success mb-3'>{ingredient}</li>
    })

    const addIngredient = (formData) => {
        const newIngredient = formData.get("ingredient")
        if (!newIngredient?.trim()) {
            return;
        }
        setIngredients(prevState => [...prevState, newIngredient])
    }

    const showRecipe = () => {
        return setRecipeShown(prevShown => !prevShown)
    }

    return (<main className='container pt-5'>
        <form className='row g-3'
              action={addIngredient}
              noValidate={true}
        >
            <div className="col-auto">
                <label htmlFor="addIngradient" className="visually-hidden">Add
                    Ingradient</label>
                <input
                    type="text"
                    className="form-control"
                    id="addIngradient"
                    aria-label='Add Ingradient'
                    placeholder="e.g. oregano"
                    name="ingredient"
                />
            </div>
            <Button
                className='btn btn-outline-dark shadow'
                content='+ Add Ingradient'/>
        </form>

        {ingredients.length > 0 && <section>
            <div className="mb-4">
                <h3 className="h4 text-success mb-3 fw-bold">
                    <i className="bi bi-basket2-fill me-2"></i>
                    Ingredients on Hand
                </h3>
                <ul className="list-group list-group-flush rounded">
                    {ingredientListItem}
                </ul>
            </div>
            {ingredients.length > 3 && <div className="card border-0 shadow">
                <div className="card-body text-center p-4">
                    <div className="mb-4">
                        <h3 className="h4 text-success mb-3 fw-bold">
                            <i className="bi bi-utensils me-2"></i>
                            Ready for a Recipe?
                        </h3>
                        <p className="text-muted lead">
                            Generate a delicious recipe from your list of ingredients.
                        </p>
                    </div>

                    <button
                        className="btn btn-outline-success btn-lg px-4 py-2 shadow-sm"
                        onClick={() => showRecipe()}
                        style={{borderRadius: '25px'}}
                    >
                        <i className="bi bi-magic me-2"></i>
                        Get a Recipe
                    </button>
                </div>
            </div>}
        </section>}

        {recipeShown && <Recipe/>}
    </main>)
}