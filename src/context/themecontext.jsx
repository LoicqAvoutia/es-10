import { Children } from 'react';
import { useState, createContext, useContext } from 'react'

const ThemeContext = createContext();

export const usetheme = () => useContext(ThemeContext);

export const Themecomponent = ({children}) =>{
    const [theme, toggleTheme] = useState(false);
    const data ={
        theme: theme,
        toggleTheme: toggleTheme
    }
    return(
        <ThemeContext value={data}>
            {children}
        </ThemeContext>
    )
}