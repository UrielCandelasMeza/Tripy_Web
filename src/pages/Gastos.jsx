import React from 'react'
import AdminMain from '../components/MainComponents/AdminMain'
import ConsultLocations from '../components/MainComponents/ConsultLocations'
import SideBar from '../components/MainComponents/SideBar'
import { useAuth } from '../context/AuthContext'
import '../scss/Gastos.scss'
import Gasto from '../components/GastoComp'
import { IoCashOutline  } from "react-icons/io5"

function Gastos() {
    const { isAdmin } = useAuth()
    return (
        <>
            {isAdmin ? (
                <AdminMain />
            ) : (
                <div className="generalContainer">
                    <div className="sideBarGastos">
                        <SideBar userName="Janik" />
                    </div>
                    <div className="divContentGastos">

                        <div className='contentGastos'>
                            <div className='titleContent'>
                            <p className='titleGastos'><IoCashOutline className='iconGastos'/>Gastos</p>

                            </div>

                            <div className='gastos'>
                                <Gasto />

                                <Gasto/>

                                <Gasto/>

                                <Gasto/>

                            </div>
                        </div>
                        <ConsultLocations />
                    </div>
                </div>
            )}
        </>
    )

}

export default Gastos;
