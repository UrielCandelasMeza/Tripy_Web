import MoonLoader from "react-spinners/MoonLoader";
import Logo1 from "../../assets/Logo1.svg";
import "../../scss/Loadingpage.scss";
function LoadingPage() {
	return (
		<div className='loadingpage'>
			<div className='rectangle'>
				<div className='Tripy'>
					<img src={Logo1} />
					<p>
						Preparando tu experiencia única.
						<br />
						¡Estamos casi listos para llevarte en un viaje inolvidable!
					</p>
				</div>
				<MoonLoader
					color='#176B87'
					cssOverride={{}}
					speedMultiplier={0.5}
					size={40}
				/>
			</div>
		</div>
	);
}

export default LoadingPage;
