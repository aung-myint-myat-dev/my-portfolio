import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [ mode, setMode ] = useState(() => {
        return localStorage.getItem('mode') || 'light';
    });

    useEffect(() => {
        const html = document.documentElement;
        localStorage.setItem('mode', mode);

        if(mode === 'dark') {
            html.classList.add('dark');
            html.classList.remove('light');
        } else {
            html.classList.add('light');
            html.classList.remove('dark');
        }
    }, [mode]);

    const toggleMode = () => {
        setMode(() => mode === 'dark' ? 'light' : 'dark');
        console.log(mode);
    }

    return (
        <ThemeContext.Provider value={{ mode, toggleMode }}>
            { children }
        </ThemeContext.Provider>
    )
}

export const useTheme = () => useContext(ThemeContext);