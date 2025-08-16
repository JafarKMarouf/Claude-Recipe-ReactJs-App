import Button from "./Button.jsx";
import {useState} from "react";

export default function Main() {

    const [ingredients, setIngredients] = useState([]);
    const ingredientListItem = ingredients.map((ingredient, index) => {
        return <li key={index} className='list-group-item bg-secondary mb-3'>{ingredient}</li>
    })

    const allIngredients = ['Chicken', 'Oregano', 'Fish', 'Tomatos']
    const handleSubmit = (event) => {
        event.preventDefault()
        const formData = new FormData(event.currentTarget);
        const newIngredient = formData.get("ingredient")

        if (!newIngredient?.trim()) {

            return;
        }
        setIngredients(prevState => [...prevState, newIngredient])
        // setIngredients(prev => [...prev, allIngredients[prev.length ]]);
        event.currentTarget.reset();
    }

    return (
        <main className='container pt-5'>
            <form className='row g-3 '
                  onSubmit={(e) => handleSubmit(e)}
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

            <ul className="list-group list-group-flush">
                {ingredientListItem}
            </ul>
        </main>
    )
}