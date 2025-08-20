import Button from "./Button.jsx";
import ClaudeRecipe from "./ClaudeRecipe.jsx";
import {useState} from "react";
import IngredientList from "./IngredientList.jsx";
import {getRecipeFromMistral} from '../ai.js';

export default function Main(props) {
    const [ingredients, setIngredients] = useState([]);
    const [recipe, setRecipe] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    // 'All-purpose flour or bread flour', 'Active' + ' dry yeast or instant yeast', 'Olive oil', 'Salt'
    const addIngredient = (formData) => {
        const newIngredient = formData.get("ingredient")
        if (!newIngredient?.trim()) {
            return;
        }
        setIngredients(prevState => [...prevState, newIngredient])
    }

    const getRecipe = async () => {
        setIsLoading(true);
        const recipeMarkDown = await getRecipeFromMistral(ingredients);
        setIsLoading(false);
        return setRecipe(recipeMarkDown)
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
                showRecipe={getRecipe}
                isDarkMode={props.isDarkMode}
            />}
        {
            isLoading &&
            <div className="my-4">
                <div className="progress">
                    <div
                        className={`progress-bar progress-bar-striped progress-bar-animated ${props.isDarkMode ? 'bg-warning' : 'bg-success'}`}
                        role="progressbar"
                        style={{width: '100%'}}
                    ></div>
                </div>
                <p className="text-center mt-2">Creating your personalized recipe...</p>
            </div>

        }
        {recipe && <ClaudeRecipe
            recipe={recipe}
            isDarkMode={props.isDarkMode}/>}
    </main>)
}