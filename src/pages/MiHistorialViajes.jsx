import { useAuth } from '../context/AuthContext'
import { useTravels } from '../context/TravelsContext'
import { useEffect } from 'react'

import SideBar from '../components/MainComponents/SideBar'
import TravelUsersCards from '../components/CardsComponents/TravelUsersCards'

import '../scss/MiHistorialViajes.scss'
import { GiCommercialAirplane } from 'react-icons/gi'

function MiHistorialViajes() {
  const { user } = useAuth()
  const { getTravelsInactive, travelsInactive } = useTravels()

  useEffect(() => {
    getTravelsInactive(user.id)
  },[])

  const travels = travelsInactive.travels
  const expenses = travelsInactive.expenses
  const locations = travelsInactive.locations
  const extras = travelsInactive.extras

  return (
    <>
      <div className="generalContainerMiHistorial">
        <div className="sideBarMiHistorial">
          <SideBar />
        </div>
        <div className="divContentMiHistorial">
          <div className="divUserMiHistorial">
            <h2>Yo</h2>
            <div className="divProfilePictureMiHistorial">
              <img className="profilePictureMiHistorial"></img>
            </div>
          </div>
          <div className="divTitleMiHistorial">
            <GiCommercialAirplane className="iconMiHistorial" />
            <p>Mi historial de viajes</p>
          </div>
          <div className="divTravelCardsMiHistorialOG">
            <div className="divTravelCardsMiHistorial">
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

export default MiHistorialViajes
