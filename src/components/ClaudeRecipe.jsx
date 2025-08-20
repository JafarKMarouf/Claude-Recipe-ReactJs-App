import Markdown from "react-markdown";

const ClaudeRecipe = (props) => {
    return (
        <section className='my-4'>

            <Markdown>
                {props.recipe}
            </Markdown>

        </section>
    )
}
export default ClaudeRecipe;