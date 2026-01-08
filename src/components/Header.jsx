import { useTheme } from "../context/ThemeContext";

export default function Header() {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="header">
            <div className="header-content">
                <h1>Where in the world ?</h1>
                {/* <h1>Où dans le monde ?</h1> */}

                <button className="theme-btn" onClick={toggleTheme}>
                    ☾ {theme === "light" ? "Mode sombre" : "Mode claire"}
                </button>
            </div>
        </header>
    );
}