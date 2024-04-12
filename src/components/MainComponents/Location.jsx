import React, { useEffect, useMemo } from "react";
import { useLocations } from "../../context/LocationsContext";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import GeneralButton from "../GeneralComponents/GeneralButton";
import TravelUsersCards from "../CardsComponents/TravelUsersCards";
import SideBar from "./SideBar";
import "../../scss/Location.scss";
import { CiLocationOn } from "react-icons/ci";
import ComentsUsersCards from "../CardsComponents/Card";
import { useTravels } from "../../context/TravelsContext";
import { useForm } from "react-hook-form";

function Location() {
  const navigate = useNavigate();
  const locationHook = useLocation();
  const { registerComent } = useTravels();
  const { register, handleSubmit } = useForm();


  const element = locationHook?.state;

  const { isAdmin, user } = useAuth();
  const { getTravelsImg2, travels: arrTrav } = useLocations();
  useEffect(() => {
    getTravelsImg2(element?.id);
  }, []);

  const image = useMemo(() => arrTrav.image?.image, [arrTrav]);
  const travelCards = useMemo(() => arrTrav?.travelCards, [arrTrav]);
  const comentsComp = useMemo(() => arrTrav?.comentarios, [arrTrav]);
  const submit = handleSubmit((data) => {
    const obj = {
      uComent: data.uComent,
      idUser: user?.id,
      idLocation: element?.id
    }
    registerComent(obj);

  })

  return (
    <>
      <div className="generalContainerLocation">
        <div className="sideBarLocation">
          <SideBar />
        </div>
        <div className="divContentLocation">
          <div className="divImgLocation">
            <img className="imgLocation" src={image} alt="imagen" />
            <div className="divLocationName">
              <CiLocationOn className="locationIconLocation" />
              <h1>{element?.location_name}</h1>
              <p>{element?.location}</p>
            </div>
          </div>
          <div className="divContentLocation2">
            <div className="divDetailsLocation">
              <div className="divDetailsLocation2">
                <div className="divDescriptionLocation">
                  <h3>Descripción</h3>
                  <p>{element?.description}</p>
                </div>
                <div className="divRateLocation">
                  <h3>Calificación</h3>
                  {element?.rate != null ? (
                    <p>{element?.rate}</p>
                  ) : (
                    <p>No se ha calificado esta locación</p>
                  )}
                </div>
                <div className="divCostLocation">
                  <h3>Costo</h3>
                  <p>${element?.cost}</p>
                </div>
                <div className="divScheduleLocation">
                  <h3>Horario</h3>
                  <p>{element?.schedule}</p>
                </div>
              </div>
              {isAdmin ? (
                <GeneralButton
                  text={"Editar la locación"}
                  onClickHandler={() => navigate(`/location/edit/${id}`)}
                />
              ) : null}
            </div>
            <div className="divTravelCardsLocationOG">
              <div className="divTravelCardsLocation">
                {travelCards?.length > 0 ? (
                  travelCards?.map((card, i) => {
                    if (
                      user.id != card?.user?.id &&
                      card?.travel?.isActive == true &&
                      card != null
                    ) {
                      return (
                        <TravelUsersCards
                          key={i}
                          sharedExpenses={card?.expense?.expense}
                          userName={card?.user?.name}
                          personsCuantity={card?.travel?.companions}
                          expenses={card?.expense?.quantity}
                          travelDate={card?.travel?.travel_date}
                          className="travelCardsTodosViajes"
                          onClick={() =>
                            navigate("/verviaje", {
                              state: { element, card, image },
                            })
                          }
                        />
                      );
                    } else if (i < 1) {
                      return (
                        <p key={i}>No hay viajes creados para esta locacion</p>
                      );
                    }
                  })
                ) : (
                  <p>No hay viajes creados para esta locacion</p>
                )}
              </div>
            </div>
            <section>
              <form onSubmit={submit}>
                <label htmlFor="comentario">

                  <textarea placeholder="Ingresa comentario..." cols="50" rows="10"
                    {...register('uComent', { required: true })}>

                  </textarea>
                </label>

                <label htmlFor="boton">
                  <input type="submit" value="Subir comentario" />
                </label>


              </form>
            </section>
            <section className="divComentsCards">
              {
                comentsComp?.length > 0 ? (
                  comentsComp?.map((card, i) => (

                    <ComentsUsersCards
                      key={i}
                      userName={card?.name}
                      comentario={card?.comentario}
                      className="divComentsCardsUsers"
                      onClick={() => {
                        if (card?.id == user?.id) {
                          return navigate("/perfil")
                        }
                        navigate("/verperfil", {
                          state: card.id,
                        })
                      }
                      }
                    />
                  ))
                )
                  : <p>no hay comentarios</p>

              }
            </section>

          </div>
        </div>
      </div>
    </>
  );
}

export default Location;
