import React from 'react'
import AdminMain from '../components/MainComponents/AdminMain'
import ConsultLocations from '../components/MainComponents/ConsultLocations'
import SideBar from '../components/MainComponents/SideBar'
import { useAuth } from '../context/AuthContext'
import '../scss/Vermiviaje.scss'

function Vermiviaje() {
    const { isAdmin } = useAuth()
    return (
        <>
            {isAdmin ? (
                <AdminMain />
            ) : (
                <div className="generalContainerVermiviaje">
                    <div className="sideBarVermiviaje">
                        <SideBar userName="Janik" />
                    </div>
                    <div className="divContentVermiviaje">


                        <div className="destino-picture-container">
                            <img
                            src=""
                            className="destino-pictureVermiviaje"
                            />
                        </div>

                        <div className="contentVermiviaje">
                            <p className='titleVermiviaje'>Destino</p>

                            <div>
                                <p className='info'>Se comparten los gatos de <a className='text1'>estancia, transporte</a></p>
                                <p className='info'>Máximo de personas en el viaje <a className='text1'>#</a></p>
                                <p className='info'>Gasto total aproximado <a className='text1'>$</a></p>
                                <p className='info'>Gastos totales hasta el momento: <a className='text1'>$</a></p>
                                <p className='info2'>Requisitos extra:</p>
                                
                                <div className="rounded-container">
                                Tu texto aquí
                                </div>
                            </div>

                            <div className='boton'>
                                <button className="rounded-buttonVermiviaje">Eliminar viaje</button>
                            </div>
                        </div>


                        <ConsultLocations />
                    </div>
                </div>
            )}
        </>
    )
}

export default Vermiviaje