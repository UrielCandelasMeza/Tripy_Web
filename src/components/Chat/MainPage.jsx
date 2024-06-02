import LogoTripy from "../../assets/logo_tripy.svg";
import "../../scss/MainPage.scss";
function MainPage() {
	return (
		<div className='mainPage_container'>
			<section className='mainPage_section'>
				<p className='paragraph_container3'>Tripy</p>
				<p className='paragraph_container1'>
					<img src={LogoTripy} />
				</p>
				<p className='paragraph_container2'>
					Seleccione un contacto para iniciar a chatear
				</p>
			</section>
		</div>
	);
}

export default MainPage;
