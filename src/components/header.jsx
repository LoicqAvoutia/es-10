import { usetheme } from '../context/themecontext'
import './header.css'

export const Header = () =>{
    const theme = usetheme();
    return(
        <>
            <div className={theme.theme ? 'light' : 'dark'}>
                <h1 className='theme-white' style={theme.theme ? null : {display: 'none'}}>THEME WHITE</h1>
                <h1 className='theme-black' style={theme.theme ? {display: 'none'} : null}>THEME BLACK</h1>
                <input 
                    className='box'
                    type="checkbox" 
                    value={theme.theme} 
                    onChange={e=>theme.toggleTheme(e.target.checked)}
                />
            </div>
        </>
    )
}