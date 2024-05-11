import { useEffect, useState } from "react";
import ConsultLocations from "../components/MainComponents/ConsultLocations";
import SideBar from "../components/MainComponents/SideBar";
import "../scss/Main.scss";
import { IoSearchOutline } from "react-icons/io5";
import { useLocations } from "../context/LocationsContext";

function Main() {
	const [search, setSearch] = useState("");
	const { getLocationsPerName } = useLocations();

	const handleInputChange = (event) => {
		setSearch(event.target.value);
	};

	const handleSubmit = async (e) => {
		await getLocationsPerName(search);
	};

	const handleKeyPress = (event) => {
		if (event.key === "Enter") {
			handleSubmit(search);
		}
	};

	useEffect(() => {
		if (search === "") {
			handleSubmit(search);
		}
	}, [search]);

	return (
		<>
			<div className='generalContainer'>
				<div className='sideBarMain'>
					<SideBar />
				</div>
				<div className='divContentMain'>
					<div className='searchBarMain'>
						<h1>Bienvenido a Tripy</h1>
						<div className='divSearchInputMain'>
							<IoSearchOutline className='iconSearchMain' />
							<input
								className='searchInputMain'
								placeholder='Buscar'
								onKeyDown={handleKeyPress}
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
			</div>
		</>
	);
}

export default Main;
