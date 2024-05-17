import "../../scss/Loadingpage.scss";
import MoonLoader from "react-spinners/MoonLoader";

function LoadingPage() {
	return (
		<div className='loadingpage'>
			<div className='rectangle'>
				<div className='Tripy'>
					<img src='../../images/Logo1.svg' />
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
