import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocations } from "../../context/LocationsContext";
import TravelsCards from "../CardsComponents/TravelsCards";
import "../../scss/ConsultLocations.scss";

function ConsultLocations() {
	const navigate = useNavigate();
	const { locations, getLocations, locationName } = useLocations();
	const [location, setLocation] = useState(null);
	const [image, setImage] = useState(null);

	const loc = useMemo(() => locations.locations, [locations]);
	const img = useMemo(() => locations.images, [locations]);

	useEffect(() => {
		getLocations();
	}, []);

	useEffect(() => {
		if (locationName != null && locationName != "") {
			for (let i = 0; i < loc.length; i++) {
				if (loc[i].location_name.toLowerCase() == locationName.toLowerCase()) {
					setLocation(loc[i]);
					setImage(img[i].image);
				}
			}
		} else if (locationName == "") {
			setLocation(null);
		}
	}, [locationName]);

	return (
		<div className='divConsultTravelCards'>
			{location ? (
				<div className='divConsultTravelCard'>
					<TravelsCards
						className='travelCard'
						src={image}
						nombDestino={location.location_name}
						onClick={() => navigate("/location", { state: location })}
					/>
				</div>
			) : loc?.length > 0 ? (
				loc?.map((element, i) => (
					<div className='divConsultTravelCard' key={i}>
						<TravelsCards
							className='travelCard'
							src={img[i].image}
							nombDestino={element.location_name}
							onClick={() => navigate("/location", { state: element })}
							key={i}
						/>
					</div>
				))
			) : (
				<h3>No hay locaciones registradas</h3>
			)}
		</div>
	);
}

export default ConsultLocations;
