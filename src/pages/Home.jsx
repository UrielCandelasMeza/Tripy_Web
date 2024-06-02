import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect } from "react";
import "../scss/Landpage.scss";
import HeaderLanding from "../components/LandingHeader";
import Navbar from "../components/Navbar";
import img1 from "../assets/img1.png";
import girlImage from "../assets/girl.png";
import destino_1 from "../assets/destino_1.svg";
import destino_2 from "../assets/destino_2.svg";
import destino_3 from "../assets/destino_3.svg";
import destino_4 from "../assets/destino_4.svg";
import destino_5 from "../assets/destino_5.svg";
import locationIcon from "../assets/location_icon.svg";
import phoneIcon from "../assets/phone_icon.svg";
import emailIcon from "../assets/email_icon.svg";
import arrowRight from "../assets/arrow-right.svg";

function Home() {
	const { isAuthenticated } = useAuth();
	const navigate = useNavigate();

	useEffect(() => {
		if (isAuthenticated) {
			navigate("/main");
		}
	}, [isAuthenticated]);
	return (
		<>
			<main className='landpage'>
				<Navbar />
				<div className='hero-container'>
					<HeaderLanding />
					<img className='img1' src={img1} alt='' />
				</div>
				<div className='b-container'>
					<p>Conoce nuestros beneficios</p>
					<div className='card-container'>
						<div className='card'>
							<h3>Económico</h3>
							<p>
								Viaja de manera económica y accesible de acuerdo con tus
								necesidades
							</p>
						</div>
						<div className='card'>
							<h3>Confiable</h3>
							<p>
								Disfruta de viajes seguros y bien organizados con nuestra
								confiabilidad
							</p>
						</div>
						<div className='card'>
							<h3>Ecológico</h3>
							<p>
								Apoya un turismo responsable y sostenible, cuidando el medio
								ambiente
							</p>
						</div>
					</div>
					<div className='second-section'>
						<img className='img2' src={girlImage} alt='' />
						<div className='p-container2'>
							<p>
								<h3>¿Por qué elegir Tripy?</h3>
								Tripy es más que una aplicación; es una iniciativa 100% mexicana
								comprometida con el cuidado del patrimonio natural y cultural de
								nuestro país. Conscientes de los impactos negativos del turismo,
								especialmente en nuestras zonas hoteleras y arqueológicas, en
								Tripy nos esforzamos por ofrecer una alternativa ecológica y
								responsable.
							</p>
						</div>
					</div>
				</div>
				<div className='m-container'>
					<div className='text_info'>
						<p>
							<h4>Embárcate en una Aventura Única con Tripy</h4>
							Únete a la comunidad Tripy y adéntrate en las zonas más hermosas y
							fascinantes de México, conectando con la naturaleza, la historia y
							las tradiciones locales de una manera consciente y sostenible.
						</p>
					</div>
					<div className='text_info_2'>
						<p>
							<h4>Apoyo a las Familias Mexicanas y Viajeros Internacionales</h4>
							En Tripy, valoramos y apoyamos a las familias mexicanas y a los
							visitantes internacionales. Ofrecemos las herramientas necesarias
							para que puedan descubrir y disfrutar de las maravillas naturales
							y culturales de México.
						</p>
					</div>
					<div className='text_info'>
						<p>
							<h4>
								Contribuyendo al Objetivo de Desarrollo Sostenible 13 (ODS 13)
							</h4>
							Nos enorgullece ser parte activa de la realización del ODS 13,
							trabajando de la mano con comunidades locales y viajeros para
							promover un turismo más sostenible y respetuoso con el medio
							ambiente.
						</p>
					</div>
				</div>
				<div className='third-section'>
					<p className='top'>Elige tu próximo destino</p>
					<div className='photos'>
						<img src={destino_5} alt='' />
						<img src={destino_4} alt='' />
						<img src={destino_3} alt='' />
						<img src={destino_2} alt='' />
						<img src={destino_1} alt='' />
						<img src='' alt='' />
					</div>
					<div className='text-3'>
						<p>¡Viaja con propósito!</p>
						<p>
							Elije Tripy y sé parte del cambio hacia un turismo más ecológico y
							responsable en México.
						</p>
					</div>
				</div>
				<div className='footer'>
					<div className='general_info'>
						<p>
							<img src={locationIcon} alt='' />
							Mar Mediterráneo 227, CDMX, México
						</p>
						<p>
							<img src={phoneIcon} alt=''></img>+52 7353451772
						</p>
						<p>
							<img src={emailIcon}></img>
							roostertech_inc@hotmail.com
						</p>
					</div>
					<div className='nav_footer'>
						<h3>Navegar</h3>
						<p>
							<a href='http://'></a>About Us
							<img src={arrowRight} alt='' />
						</p>
						<p>
							<a href='http://'></a>Soporte
							<img src={arrowRight} alt='' />
						</p>
						<p>
							<a href='http://'></a>Términos y condiciones
							<img src={arrowRight} alt='' />
						</p>
					</div>
					<div className='about_footer'>
						<h3>RoosterTech</h3>
						<p>
							En RoosterTech, nos dedicamos a fomentar la innovación continua en
							la industria tecnológica, brindando soluciones de vanguardia
							accesibles para la comunidad.
						</p>
					</div>
				</div>
			</main>
		</>
	);
}

export default Home;
