import { faBars } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import '../styles/HeaderSicron.css'
import { useState } from 'react'

export default function HeaderSicron() {
    const [ menuIsOpen, setMenuIsOpen ] = useState(false);

    const toggleMenu = () => (
        setMenuIsOpen(!menuIsOpen)
    )

    return (
        <header>

            { /* Container para a Logo */}
            <div className='container-logo'>
                <img src="/public/assets/Logo.svg" alt="" />
                <p>SICRON</p>
            </div>
            

            <FontAwesomeIcon icon={faBars} onClick={toggleMenu}/>

            { /* Menu suspenso */}
            { menuIsOpen && (
                <nav className='container-menu'>
                    <a href="">Página Inicial</a>
                    <a href="">Portal de Doações</a>
                    <a href="">Portal de Voluntáriado</a>
                </nav>
            )}
        </header>
    )
}