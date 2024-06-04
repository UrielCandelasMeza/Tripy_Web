import { useEffect, useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import ConsultLocations from "../components/MainComponents/ConsultLocations";
import LoadingPage from "../components/Loading/LoadingPage";
import SideBar from "../components/MainComponents/SideBar";
import { useLocations } from "../context/LocationsContext";
import "../scss/Main.scss";

function Main() {
	const [search, setSearch] = useState("");
	const { getLocationsPerName, loading, getLocations } = useLocations();

	const handleInputChange = (event) => {
		setSearch(event.target.value);
	};

	const handleSubmit = (e) => {
		getLocationsPerName(search);
	};

	useEffect(() => {
		handleSubmit(search);
	}, [search]);

	useEffect(() => {
		getLocations();
	}, []);

	return (
		<>
			<div className='generalContainer'>
				<div className='sideBarMain'>
					<SideBar />
				</div>
				{loading ? (
					<div className='divLoadingPage'>
						<LoadingPage />
					</div>
				) : (
					<div className='divContentMain'>
						<div className='searchBarMain'>
							<h1>Bienvenido a Tripy</h1>
							<div className='divSearchInputMain'>
								<IoSearchOutline className='iconSearchMain' />
								<input
									className='searchInputMain'
									placeholder='Buscar'
									onChange={handleInputChange}
								/>
							</div>
						</div>
						<div className='generalContentMain'>
							<p className='pContentMain'>Escoge un destino</p>
							<div className='divConsultTravelCards'>
								<ConsultLocations searchParam={search} />
							</div>
						</div>
					</div>
				)}
			</div>
		</>
	);
}

export default Main;
