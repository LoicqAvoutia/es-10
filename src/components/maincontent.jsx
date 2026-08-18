import './maincontent.css'
import { usetheme } from '../context/themecontext'

export const Maincontent = () =>{
    const theme = usetheme();
    return(
        <>
            <div className={theme.theme ? 'clight' : 'cdark'}>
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