import { useState } from "react"
import { createContext } from "react"

export const ThemeDataContext = createContext()

const ThemeContext = (props) => {

    const [theme, setTheme] = useState('light')

    return (
        <div>
            <ThemeDataContext.Provider value={[theme,setTheme]}>
                {/* <ThemeContext>
                <App />
                </ThemeContext>
                
                So React literally renders <App /> there */}
                
                {props.children}
            </ThemeDataContext.Provider>
        </div>
    )
}

export default ThemeContext