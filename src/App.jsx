import Header from "./components/Header.jsx";
import Main from "./components/Main.jsx";
import {useState} from "react";

export function App() {
    const [isLightOn, setIsLightOn] = useState(true);

    function handleLightBulb() {
        setIsLightOn(!isLightOn);
    }

    // function handleClicked() {
    //     console.log('clicked')
    // }
    //
    // function onMouseHovered() {
    //     console.log('It was Mouse Hovefalsered')
    // }

    return (<>
        <Header/>
        <Main/>
        {/*<main*/}
        {/*    className='container-fluid min-vh-100 d-flex flex-column justify-content-center align-items-center'>*/}
        {/*    <div className='text-center'>*/}
        {/*    <div className='mb-4 p-3 rounded-circle bg-light shadow-lg mx-auto'*/}
        {/*         style={{ width: '250px', height: '250px' }}>*/}
        {/*        <img*/}
        {/*            className='img-fluid w-100 h-100 object-fit-contain border-0'*/}
        {/*            src={isLightOn ? LightBulb : DarkBulb}*/}
        {/*            alt={isLightOn ? 'Light is on' : 'Light is off'}*/}
        {/*            style={{*/}
        {/*                transition: 'all 0.3s ease-in-out',*/}
        {/*                filter: isLightOn ? 'brightness(1.2) drop-shadow(0 0 20px rgba(255, 193, 7, 0.6))' : 'brightness(0.8)'*/}
        {/*            }}*/}
        {/*        />*/}
        {/*    </div>*/}
        {/*    <Button*/}
        {/*        className={`btn fs-5 px-5 py-3 rounded-pill shadow ${*/}
        {/*            isLightOn ? 'btn-outline-warning' : 'btn-warning'*/}
        {/*        }`}*/}
        {/*        content={isLightOn ? 'Turn OFF' : 'Turn ON'}*/}
        {/*        onClick={handleLightBulb}*/}
        {/*    />*/}
        {/*    </div>*/}
        {/*</main>*/}

    </>)
}

