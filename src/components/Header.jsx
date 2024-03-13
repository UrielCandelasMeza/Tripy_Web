import { useAuth } from '../context/AuthContext'

import HeaderRoot from './HeaderComponents/HeaderRoot'

import '../scss/Header.scss'
import GeneralButton from './GeneralComponents/GeneralButton'

function Header() {
  const { isAuthenticated, logoutFunc } = useAuth()

  //console.log(isAuthenticated);
  return (
    <header className="header">
      <HeaderRoot />
    </header>
  )
}

export default Header
