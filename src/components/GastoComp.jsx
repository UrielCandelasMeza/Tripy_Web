import { useAuth } from '../context/AuthContext'
import '../scss/GastoComp.scss'

import HeaderRoot from './HeaderComponents/HeaderRoot'

import '../scss/Header.scss'
import GeneralButton from './GeneralComponents/GeneralButton'

function Gasto() {
    const { isAuthenticated, logoutFunc } = useAuth()

    //console.log(isAuthenticated);
    return (
        <div className='gastoComp'>
            <p>Nombre del gasto</p>
            <p className='simbolGasto'>$</p>
        </div>
    )
}

export default Gasto