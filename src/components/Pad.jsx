export default function Pad(props) {

    // const toggleOpacity = () => {
    //     setOpacity(prevOpacity => !prevOpacity);
    // }


    return (
        <button style={{backgroundColor: props.color, opacity: props.opacity ? 1 : .2}}
                onClick={() => props.toggle(props.id)}
                className='btn-lg p-5 m-3'>
        </button>
    )
}