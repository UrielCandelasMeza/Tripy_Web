import { useAuth } from "../context/AuthContext"
import { Link } from "react-router-dom"
import "../scss/LandingHeader.scss"

function LandingHeader() {
    const { isAuthenticated, logoutFunc } = useAuth()

    return (
        <div className='h1-container'>
            <p style={{ color: '#000' }}>Viajar por México nunca había sido tan fácil</p>
            <p className="p-hero" style={{ color: '#000' }}>Con Tripy date la oportunidad de vivir nuevas experiencias</p>
            <Link to={'/login'} style={{ textDecoration: 'none' }}><button>Empezar a viajar</button></Link>
        </div>

    )
}

export default LandingHeader;
