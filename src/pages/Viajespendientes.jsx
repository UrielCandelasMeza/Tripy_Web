import React from 'react'
import ConsultLocations from '../components/MainComponents/ConsultLocations'
import SideBar from '../components/MainComponents/SideBar'
import Viajependiente from '../components/Viajependiente'
import '../scss/Viajespendientes.scss'

function Viajespendientes() {
    return (
        <div className="generalContainer">
            <div className="sideBarViajespendientes">
                <SideBar userName="Janik" />
            </div>
            <div className="divContentViajespendientes">

                <div className='contentViajespendientes'>
                    <div className='titleContent'>
                        <p className='titleViajespendientes'>Viajes pendientes</p>

                    </div>

                    <div className='containerViajespendientes'>

                        <Viajependiente/>

                        <Viajependiente/>

                        <Viajependiente/>

                    </div>



                </div>
            </div>
            <ConsultLocations />
        </div>
    )

}

export default Viajespendientes;