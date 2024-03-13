import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLocations } from "../../context/LocationsContext";
import TravelsCards from "../CardsComponents/TravelsCards";
import "../../scss/ConsultLocations.scss";

function ConsultLocations() {
  const navigate = useNavigate();
  const { locations, getLocations } = useLocations();
  useEffect(() => {
    getLocations();
  }, []);
  const loc = locations.locations;
  const img = locations.images;
  return (
    <div className="divConsultTravelCards">
      {loc?.length > 0 ? (
        loc?.map((element, i) => (
          <div className="divConsultTravelCard" key={i}>
            <TravelsCards
              className="travelCard"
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
