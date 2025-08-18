const Button = (props) => (
    <div className="col-auto">
        <button
            type="text"
            className={`btn ${props.className} `}
            onClick={props.onClick}
            style={props.style}
        >{props.content}</button>
    </div>
)
export default Button