import { Link } from "react-router-dom";
import "../scss/Navbar.scss";

import arrowDown from "../assets/arrow-down.svg";

function Navbar() {
	return (
		<div className='navbar-container'>
			<div className='about_us'>
				<p>
					Acerca de Nosostros <img src={arrowDown} alt='' />
				</p>
			</div>
			<div className='support'>
				<p>
					Soporte
					<img src={arrowDown} alt='' />
				</p>
			</div>
			<div className='politicas'>
				<Link to={"/terms"} style={{ textDecoration: "none", color: "white" }}>
				<p>
					Politicas
					<img src={arrowDown} alt='' />
				</p>
				</Link>
			</div>
			<div className='logo'>
				<Link to={"/"} style={{ textDecoration: "none", color: "white" }}>
				<p>TRIPY</p>
				</Link>
			</div>
			<div className='register'>
				<Link to={"/register"} style={{ textDecoration: "none" }}>
					<p>Registrarse</p>
				</Link>
			</div>
			<div className='login'>
				<Link to={"/login"} style={{ textDecoration: "none" }}>
					<p>Iniciar Sesión</p>
				</Link>
			</div>
		</div>
	);
}

export default Navbar;
