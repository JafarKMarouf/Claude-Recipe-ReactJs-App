import Header from "./components/Header.jsx";
import Main from "./components/Main.jsx";
import {useState} from "react";
import padsData from "./components/padsData"
import Pad from "./components/Pad.jsx";

export function App() {
    const [isDarkMode, setDarkMode] = useState(false);
    const [pads, setPads] = useState(padsData)

    const toggleDarkMode = () => {
        setDarkMode(prevDarkMode => !prevDarkMode);
    }

    function togleAllPadsOff() {
        setPads(prevState => (
            prevState.map(item => ({
                ...item,
                on: false
            }))
        ))
    }

    function togleAllPadsOn() {
        setPads(prevState => (
            prevState.map(item => ({
                ...item,
                on: true
            }))
        ))
    }

    function toggleOn(id) {
        setPads(prevPads => {
            return prevPads.map(item => {
                return item.id === id ? {...item, on: !item.on} : item
            })
        })
    }

    const padElements = pads.map(pad => {
        return (
            <Pad key={pad.id}
                 id={pad.id}
                 color={pad.color}
                 opacity={pad.on}
                 toggle={toggleOn}
            />
        );
    })

    return (
        <div style={{
            backgroundColor: isDarkMode ? "#1a1a1a" : "#f8f9fa",
            color: isDarkMode ? "#e9ecef" : "#212529",
            minHeight: "100vh",
            transition: "all 0.3s ease"
        }}>
            <div className="d-flex justify-content-end p-2">
                <button
                    className={`btn rounded-circle p-2 shadow-sm ${
                        isDarkMode
                            ? "btn-outline-warning"
                            : "btn-outline-primary"
                    }`}
                    id="themeToggle"
                    type="button"
                    onClick={toggleDarkMode}
                    style={{
                        width: "50px",
                        height: "50px",
                        backgroundColor: isDarkMode ? "#2d3748" : "#ffffff",
                        borderColor: isDarkMode ? "#fbbf24" : "#0d6efd",
                        color: isDarkMode ? "#fbbf24" : "#0d6efd",
                        transition: "all 0.3s ease",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                    }}
                >
                    {
                        !isDarkMode ?
                            <i className="bi bi-sun-fill sun-icon"></i>
                            :
                            <i className="bi bi-moon-stars-fill"></i>
                    }
                </button>
            </div>
            {padElements}

            <button className='btn btn-danger'
                    onClick={togleAllPadsOff}
            >
                Turn All Off
            </button>
            <button className='btn btn-success'
                    onClick={togleAllPadsOn}
            >
                Turn All On
            </button>

            {/*<Header/>*/}
            {/*<Main/>*/}
        </div>)
}
