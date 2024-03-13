import SideBar from '../components/MainComponents/SideBar'
import TravelUsersCards from '../components/CardsComponents/TravelUsersCards'

import '../scss/VerTodosLosViajes.scss'
import { GiCommercialAirplane } from 'react-icons/gi'

function Viajescompartidos() {
    return (
        <>
            <div className="generalContainerTodosViajes">
                <div className="sideBarTodosViajes">
                    <SideBar userName="Janik" />
                </div>
                <div className="divContentTodosViajes">
                    <div className="divUserTodosViajes">
                        <h2>Elliot</h2>
                        <div className="divProfilePictureTodosViajes">
                            <img className="profilePictureTodosViajes"></img>
                        </div>
                    </div>
                    <div className="divTitleTodosViajes">
                        <GiCommercialAirplane className="iconTodosViajes" />
                        <p>Viajes compartidos</p>
                    </div>
                    <div className="divTravelCardsTodosViajesOG">
                        <div className="divTravelCardsTodosViajes">
                            <TravelUsersCards
                                userName="Elliot"
                                expenses="500"
                                travelDate="10/10/2022"
                                className="travelCardsTodosViajes"
                                personsCuantity="2"
                                sharedExpenses="Transporte y alimentación"
                            />
                            <TravelUsersCards
                                userName="Elliot"
                                expenses="500"
                                travelDate="10/10/2022"
                                className="travelCardsTodosViajes"
                                personsCuantity="2"
                                sharedExpenses="Transporte y alimentación"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Viajescompartidos