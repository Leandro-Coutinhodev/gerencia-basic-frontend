import { Link } from "react-router-dom"
import styles from "./Home.module.css"

function Home() {

    return (
        <div className={styles.container}>
            <section className={styles.hero}>
                <h1>Bem-vindo ao Gerenciador de Projetos</h1>
                <p>Organize, acompanhe e entregue seus projetos com eficiência.</p>
                <div className={styles.actions}>
                    <Link to="/projetos" className={styles.btn}>Ver Projetos</Link>
                    <Link to="/empresas" className={styles.btnSecondary}>Empresas Parceiras</Link>
                </div>
            </section>
        </div>
    )
}

export default Home