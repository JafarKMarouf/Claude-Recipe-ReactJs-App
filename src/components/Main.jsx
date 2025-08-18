import Button from "./Button.jsx";
import ClaudeRecipe from "./ClaudeRecipe.jsx";
import {useState} from "react";
import IngredientList from "./IngredientList.jsx";

export default function Main(props) {
    const [ingredients, setIngredients] = useState(['All-purpose flour or bread flour', 'Active' + ' dry yeast or instant yeast', 'Olive oil', 'Salt']);
    const [recipeShown, setRecipeShown] = useState(false);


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
        <form className='row g-3 mb-3'
              action={addIngredient}
              noValidate={true}>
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
                className={`btn ${props.isDarkMode ? 'btn-outline-warning' : 'btn-outline-success'} shadow`}
                content='+ Add Ingradient'/>
        </form>

        {ingredients.length > 0 &&
            <IngredientList
                ingredients={ingredients}
                showRecipe={showRecipe}
                isDarkMode={props.isDarkMode}
            />}

        {recipeShown && <ClaudeRecipe isDarkMode={props.isDarkMode}/>}
    </main>)
}