import Header from "./components/Header.jsx";
import Main from "./components/Main.jsx";
import {useState} from "react";
import Button from "./components/Button.jsx";

export function App() {
    const [isDarkMode, setDarkMode] = useState(false);

    const toggleDarkMode = () => {
        setDarkMode(prevDarkMode => !prevDarkMode);
    }


    return (
        <div style={{
            color: isDarkMode ? "#e9ecef" : "#212529",
            minHeight: "100vh",
            transition: "all 0.3s ease"
        }}
             className={`${isDarkMode ? 'bg-dark':'bg-gradient'}`}
        >
            <div className="d-flex justify-content-end p-2">
                <Button
                    className={`rounded-circle p-2 shadow-sm ${
                        isDarkMode
                            ? "btn-outline-warning"
                            : "btn-outline-primary"
                    }`}
                    content={isDarkMode ? <i className="bi bi-sun-fill sun-icon"></i> :
                        <i className="bi bi-moon-stars-fill"></i>}
                    onClick={toggleDarkMode}
                    style={{
                        width: "50px",
                        height: "50px",
                        backgroundColor: isDarkMode ? "#2d3748" : "#ffffff",
                        borderColor: isDarkMode ? "#fbbf24" : "#0d8101",
                        color: isDarkMode ? "#fbbf24" : "#0d8101",
                        transition: "all 0.3s ease",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                    }}
                />
            </div>
            <Header isDarkMode={isDarkMode}/>
            <Main isDarkMode={isDarkMode}/>
        </div>)
}
