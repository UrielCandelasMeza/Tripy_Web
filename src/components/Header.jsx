import HeaderRoot from "./HeaderComponents/HeaderRoot";

import "../scss/Header.scss";

function Header() {
	// console.log(isAuthenticated);
	return (
		<header className='header'>
			<HeaderRoot />
		</header>
	);
}

export default Header;
