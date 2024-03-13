import SideBar from '../components/MainComponents/SideBar'
import TravelUsersCards from '../components/CardsComponents/TravelUsersCards'
import ReviewCard from '../components/CardsComponents/ReviewCard'
import { useAuth } from '../context/AuthContext'
import { useTravels } from '../context/TravelsContext'
import { useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'

import '../scss/VerPerfil.scss'
import { GiCommercialAirplane } from 'react-icons/gi'
import GeneralButton from '../components/GeneralComponents/GeneralButton'

function VerPerfil() {
  const navigate = useNavigate()

  const { id, name } = useParams()

  const { getComentaries, commentaries, user } = useAuth()
  const { getTravelsInactive, travelsInactive } = useTravels()

  useEffect(() => {
    getTravelsInactive(id)
    getComentaries(id)
  },[])

  const users = commentaries.users
  const comentaries = commentaries.commentaries

  const travels = travelsInactive.travels
  const expenses = travelsInactive.expenses
  const locations = travelsInactive.locations
  const extras = travelsInactive.extras

  const onClickHandler = (i) => {
    if (user.id === users[i].id) {
      navigate('/perfil')
    } else {
      navigate(`/verperfil/${users[i].id}/${users[i].name}`)
    }
  }

  return (
    <>
      <div className="generalContainerTodosViajes">
        <div className="sideBarTodosViajes">
          <SideBar />
        </div>
        <div className="divContentTodosViajes">
          <div className="divUserTodosViajes">
            <h2>{name}</h2>
            <div className="divProfilePictureTodosViajes">
              <img className="profilePictureTodosViajes"></img>
            </div>
          </div>
          <div className="divTitleTodosViajes">
            <div className="divTitleIzquierda">
              <GiCommercialAirplane className="iconTodosViajes" />
              <p>Viajes</p>
            </div>
            <div className="divTitleDerecha">
              <Link to={`/verTodosLosViajes/${id}/${name}`} className="link">
                <p>Ver todo</p>
              </Link>
            </div>
          </div>
          <div className="divTravelCardsTodosViajesOG">
            <div className="divTravelCardsTodosViajes">
              {travels?.map((travel, i) => {
                if (i < 5) {
                  return (
                    <TravelUsersCards
                      key={i}
                      userName={locations[i].location_name}
                      expenses={expenses[i].quantity}
                      travelDate={travel.travel_date}
                      className="travelCardsTodosViajes"
                      personsCuantity={travel.companions}
                      sharedExpenses={expenses[i].expense}
                    />
                  )
                }
              })}
            </div>
          </div>
          <div className="headerReviews">
            <p className="p-Reviews">Reseñas</p>
            <GeneralButton
              text="Añadir reseña"
              className="buttonReviews"
              onClickHandler={() => {
                navigate(`/reseñaUsuario/${id}`)
              }}
            />
          </div>
          <div className="divReviews">
            {comentaries?.map((comentary, i) => (
              <ReviewCard
                key={i}
                onClick={() => onClickHandler(i)}
                comment={comentary.comentary_text}
                date={comentary.createdAt}
                punctuation={comentary.rate}
                userName={users[i].userName}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default VerPerfil
