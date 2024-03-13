import { useAuth } from '../context/AuthContext'
import '../scss/Header.scss'
import '../scss/TravelUsersCards.scss'
import '../scss/Viajependiente.scss'
import TravelUsersCards from '../components/CardsComponents/TravelUsersCards'
import '../scss/Viajependiente.scss'


function Viajependiente() {
    const { isAuthenticated, logoutFunc } = useAuth()

    return (


        <div className='viajePendiente'>
            <p>Fecha del viaje</p>
            <TravelUsersCards/>
        </div>

    )
}

export default Viajependiente