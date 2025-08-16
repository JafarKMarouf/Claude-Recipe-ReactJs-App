const Button = (props) => (
    <div className="col-auto">
        <button
            type="text"
            className={`btn ${props.className} mb-3`}
            onClick={props.onClick}
        >{props.content}</button>
    </div>
)
export default Button