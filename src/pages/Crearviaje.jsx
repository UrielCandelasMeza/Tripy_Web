import React, { useEffect, useState } from "react";
import AdminMain from "../components/MainComponents/AdminMain";
import ConsultLocations from "../components/MainComponents/ConsultLocations";
import SideBar from "../components/MainComponents/SideBar";
import { useAuth } from "../context/AuthContext";
import { useLocations } from "../context/LocationsContext";
import { useTravels } from "../context/TravelsContext";
import "../scss/Crearviaje.scss";
import { IoAirplaneOutline, IoCloudyNight, IoPersonOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

function Crearviajepage() {
  const navigate = useNavigate();
  const { locAndTransp, getLocations_Transports } = useLocations();
  const { user, isAdmin } = useAuth();
  const { registerNewTravelFunc } = useTravels();

  const [value2, setValue2] = useState("");
  const [value, setValue] = useState(0);
  const [quantity, setQuantity] = useState("");
  const [companions, setCompanions] = useState(2);
  const [extra, setExtra] = useState("");
  const [travel_date, setTravel_date] = useState(new Date());
  const [typeOfExpenses, setTypeOfExpenses] = useState("");
  const [typeTransportation, setTypeTransportation] = useState(null);
  const [mostrarSelect, setMostrarSelect] = useState(false);

  const id_user1 = user.id;

  let data1 = [];
  let data2 = [];

  useEffect(() => {
    async function fetchData() {
      try {
        await getLocations_Transports();
      } catch (error) {}
    }
    fetchData();
  }, []);
  data1 = locAndTransp?.locations;
  data2 = locAndTransp?.transports;

  const handleTextChange = (text, state) => {
    const formattedText = text.replace(/[ ,\-\.]/g, "");
    state(formattedText);
  };

  const handleInputChange = (event) => {
    const value = event.target.value
    const newValue = value.replace(/[^0-9]/g, "");
    setValue(newValue);
    setQuantity(newValue);
  };

  const handleOptionChange = (event) => {
    setSelectedOption(event.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (value2 == "") {
      return alert("No ha seleccionado una locacion")
    } else {
      setValue2(value2);
    }

    const newTypeTransportation = () => {
      if (typeTransportation == null) {
        return 5;
      } else {
        return parseInt(typeTransportation);
      }
    };

    try {
      const newTravel = {
        id_user1,
        id_location: value2,
        travel_date,
        id_transportation: parseInt(newTypeTransportation()),
        expense: typeOfExpenses,
        quantity: parseInt(quantity),
        extra,
        companions: parseInt(companions),
      };
      console.log(newTravel);

      //const res = await registerNewTravelFunc(newTravel);
      //navigate("/main");
    } catch (error) {
      alert("Ha ocurrido un error: " + error);
      console.log(error);
    }
  };

  const handleRadioChange = (e) => {
    const radio = e.target.value;

    if (radio === "Transporte") {
      setMostrarSelect(true);
    } else {
      setMostrarSelect(false);
    }
    setTypeOfExpenses(e.target.value);
  };

  return (
    <>
      <div className="generalContainer">
        <div className="sideBarCrearviaje">
          <SideBar userName="Janik" />
        </div>
        <div className="divContentCrearviaje">
          <div className="content">
            <p className="title">
              <IoAirplaneOutline className="iconCrearviaje" /> Crear viaje
            </p>

            <form onSubmit={handleSubmit}>
              <div className="divContentCrearviaje2">
                <div className="divElementosIzquierdaCrearViaje">
                  <p className="textCrearviaje">Destino</p>
                  <select id="lang" onChange={(e) => setValue2(e.target.value)}>
                    <option value="">Seleccionar</option>
                    {data1
                      ? data1.map((location, i) => (
                          <option value={location.id} key={i}>
                            {location.location_name}
                          </option>
                        ))
                      : null}
                  </select>

                  <div className="costoCrearviaje">
                    <p className="textCrearviaje">Costo total aproximado</p>
                    <div className="costo-input-container">
                      <span className="spancosto">$</span>
                      <input
                        type="text"
                        value={value ? value : ""}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>

                  <div className="divFechaCrearviaje">
                    <p className="textCrearviaje">Fecha de viaje</p>
                    <div className="costo-input-container">
                      <input
                        type="date"
                        onChange={(e) => setTravel_date(e.target.value)}
                      />
                    </div>
                  </div>

                  <p className="textCrearviaje">Gastos a compartir</p>
                  <div className="radiobuttonGastos">
                    <label>
                      <input
                        type="radio"
                        name="gastosCompartir"
                        value="Transporte"
                        onChange={handleRadioChange}
                      />
                      Transporte
                    </label>
                  </div>
                  <div className="radiobuttonGastos">
                    <label>
                      <input
                        type="radio"
                        name="gastosCompartir"
                        value="Estancia"
                        onChange={handleRadioChange}
                      />
                      Estancia
                    </label>
                  </div>

                  <p className="textCrearviaje">
                    Número de usuarios que se pueden unir al viaje
                  </p>
                  <div className="costo-input-container">
                    <span className="spanNumusuarios">
                      <IoPersonOutline className="iconPerson" />
                    </span>
                    <input
                      type="text"
                      onChange={(e) => {
                        let text = e.target.value;
                        text = text.charAt(0);
                        const formattedText = text.replace(/[^2-9]/g, "");
                        setCompanions(formattedText);
                      }}
                      value={companions}
                    />
                  </div>
                </div>

                <div className="divElementosDerechaCrearViaje">
                  <div className="containerRequisitosExtra">
                    <p className="text1Crearviaje">Requisitos extra</p>
                    <div className="contenedorInputRequisitos">
                      <input
                        className="rounded-inputCrearviaje"
                        onChange={(e) => setExtra(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="selectTransport">
                    {mostrarSelect && (
                      <div>
                        <label>
                          Selecciona una opción:
                          <select
                            value={
                              typeTransportation ? typeTransportation.value : ""
                            }
                            onChange={
                              (e) => {setTypeTransportation(e.target.value)
                              console.log(e.target.value)}
                            }
                          >
                            {data2
                              ? data2.map((transport, i) => {
                                if (transport.id != 5) {
                                 return(
                                    <option key={i} value={transport.id}>
                                      {transport.transport}
                                    </option>
                                  )
                                }
                              })
                              : null}
                          </select>
                        </label>
                      </div>
                    )}
                  </div>
                </div>

                <div className="boton">
                  <button className="rounded-buttonCrearviaje">Crear</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Crearviajepage;
