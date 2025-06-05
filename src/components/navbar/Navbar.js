import styles from "./Navbar.module.css"
import {Link} from 'react-router-dom'

function Navbar() {

    return (
        <nav className={styles.navbar}>
            <div className={styles.logo}>GerProject</div>
            <ul className={styles.navLinks}>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/projetos">Projetos</Link></li>
                <li><Link to="/empresas">Empresas</Link></li>
                <li><Link to="/contatos">Contatos</Link></li>
            </ul>
        </nav>
    )
}

export default Navbar