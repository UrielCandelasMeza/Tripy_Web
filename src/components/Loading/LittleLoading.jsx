import "../../scss/Loadingpage.scss";
import MoonLoader from "react-spinners/MoonLoader";

function LittleLoading() {
	return (
		<div className='loadingpage'>
			<MoonLoader
				color='#176B87'
				cssOverride={{}}
				speedMultiplier={0.5}
				size={40}
			/>
		</div>
	);
}

export default LittleLoading;
