import React, { useContext } from 'react'
import ThemeContext from './ThemeContext'

function ThemeButton() {
    const {theme, setTheme} = useContext(ThemeContext);
  return (
    <div>
       <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>  Switch to {theme === "light" ? "Dark" : "Light"} Mode</button>

    </div>
  )
}

export default ThemeButton
