import SideBar from '../components/MainComponents/SideBar'
import TravelUsersCards from '../components/CardsComponents/TravelUsersCards'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTravels } from '../context/TravelsContext'

import '../scss/VerTodosLosViajes.scss'
import { GiCommercialAirplane } from 'react-icons/gi'

function VerTodosLosViajes() {
  const { id, name } = useParams()

  const { getTravelsInactive, travelsInactive } = useTravels()

  useEffect(() => {
    getTravelsInactive(id)
  },[])

  const travels = travelsInactive.travels
  const expenses = travelsInactive.expenses
  const locations = travelsInactive.locations
  const extras = travelsInactive.extras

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
            <GiCommercialAirplane className="iconTodosViajes" />
            <p>Viajes</p>
          </div>
          <div className="divTravelCardsTodosViajesOG">
            <div className="divTravelCardsTodosViajes">
              {travels?.map((travel, i) => (
                <TravelUsersCards
                  key={i}
                  userName={locations[i].location_name}
                  expenses={expenses[i].quantity}
                  travelDate={travel.travel_date}
                  className="travelCardsTodosViajes"
                  personsCuantity={travel.companions}
                  sharedExpenses={expenses[i].expense}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default VerTodosLosViajes
