import { useTheme } from "../../context/ThemeContext";

const ThemeToggle = () => {

    const {
        dark,
        setDark
    } = useTheme();

    return (
        <button
            onClick={() => setDark(!dark)}
            className="bg-gray-700 px-4 py-2 rounded-full"
        >
            {dark ? "Light" : "Dark"}
        </button>
    );
};

export default ThemeToggle;