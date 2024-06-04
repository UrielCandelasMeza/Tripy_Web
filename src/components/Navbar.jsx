import { Link, useNavigate } from "react-router-dom";
import "../scss/Navbar.scss";

import arrowDown from "../assets/arrow-down.svg";

function Navbar() {

	const navigate = useNavigate();

	return (
		<div className='navbar-container'>
			<div className='about_us'>
				<p onClick={() => navigate("/aboutUs")} style = {{cursor: 'pointer'}}>
					Acerca de Nosostros
					<img src='../../images/arrow-down.svg' alt='' srcSet='' />
				</p>
			</div>
			<div className='support'>
				<p onClick={() => navigate("/support")} style = {{cursor: 'pointer'}}>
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
