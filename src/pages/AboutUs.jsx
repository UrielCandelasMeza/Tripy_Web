import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import AboutUsImage from "../assets/destino_3.svg";
import TeamImage from "../assets/teamImg.jpg";
import "../scss/AboutUs.scss";

function AboutUs() {
	const navigate = useNavigate();

	return (
		<>
			<div className='generalContainerAboutUs'>
				<div className='divNavBarAboutUs'>
					<Navbar />
				</div>
				<div className='divHeaderAboutUs'>
					<h1>Viajar ahora es más fácil</h1>
					<p>
						Tripy proporciona las mejores experiencias de viaje dentro de la
						República Mexicana.
					</p>
				</div>

				<div className='divContentAboutUs'>
					<div
						className='divImgAboutUs'
						style={{ backgroundImage: `url(${AboutUsImage})` }}
					></div>
					<div className='divContentTextAboutUs'>
						<div className='divTextAboutUs'>
							<h1>Nuestra misión</h1>
							<p>
								Brindar a los viajeros la mejor experiencia posible a través de
								una red de viajes de alto valor.
							</p>
						</div>
					</div>
				</div>

				<div className='divOtherContentAboutUs'>
					<div className='divOtherContentAboutUsLeft'>
						<div className='divOtherContentAboutUsFiller'>
							<h1>¿Qué ofrecemos?</h1>
							<p>
								Tripy ofrece una amplia gama de funcionalidades diseñadas para
								hacer que tus viajes sean más cómodos y memorables. Desde el
								emparejamiento con otros usuarios hasta el seguimiento de los
								gastos durante el viaje, estamos aquí para ayudarte en cada paso
								de tu viaje.
							</p>
						</div>
					</div>
					<hr />
					<div className='divOtherContentAboutUsRight'>
						<div className='divOtherContentAboutUsFiller'>
							<h1>La historia</h1>
							<p>
								La idea de Tripy nació de nuestra propia pasión por los viajes y
								nuestro deseo de hacer que la planificación de viajes sea más
								sencilla y agradable. Decidimos crear una herramienta que
								combinen nuestra experiencia técnica con nuestro amor por
								explorar el mundo.
							</p>
						</div>
					</div>
				</div>
				<div className='divAboutUsRoosterTech'>
					<div className='divAboutUsRoosterTechContentText'>
						<div className='divAboutUsRoosterTechText'>
							<h1>Somos RoosterTech</h1>
							<p>
								El equipo de empresa líder detrás de Tripy y en el desarrollo de
								soluciones innovadoras de software. Nuestro equipo está
								compuesto por apasionados en la tecnología que se esfuerzan por
								ofrecer productos de la más alta calidad. Creemos en la
								importancia de crear aplicaciones que no solo funcionen bien,
								sino que también ofrezcan una experiencia excepcional al
								usuario.
							</p>
						</div>
					</div>
					<div
						className='divAboutUsRoosterTechImg'
						style={{ backgroundImage: `url(${TeamImage})` }}
					></div>
				</div>
				<div className='divAboutUsFooter'>
					<h1>Empieza a usar Tripy aquí</h1>
					<div className='divAboutUsFooterBtn'>
						<button onClick={() => navigate("/register")} className='btn'>
							Registrarse
						</button>
					</div>
					<p>© 2023 Tripy. Todos los derechos reservados.</p>
				</div>
			</div>
		</>
	);
}

export default AboutUs;
