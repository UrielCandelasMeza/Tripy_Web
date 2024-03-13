import React, { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import AdminMain from '../components/MainComponents/AdminMain'
import ConsultLocations from '../components/MainComponents/ConsultLocations'
import SideBar from '../components/MainComponents/SideBar'
import { useAuth } from '../context/AuthContext'
import { useTravels } from '../context/TravelsContext'
import { io } from 'socket.io-client'

import '../scss/Verviaje.scss'

function Verviajepage() {
  const host = 'http://localhost:3000'
  const socket = io(host)
  const { isAdmin, user } = useAuth() 
  const {
    id_travel,
    id_user1,
    name,
    companions,
    expenses,
    extras,
    destination,
    typeOfExpenses,
  } = useParams()

  const { getAllExtrasFunc, extra, addRequest } = useTravels()

  const handleSubmit = async(e) => {
    e.preventDefault()
    const data = {
      id_travel: parseInt(id_travel),
      id_user1: parseInt(id_user1),
      id_user2: user.id,
    }
    const res = await addRequest(data)
    const socketData = {
      id: user ? user.id : 0,
      req: res
    }
    socket.emit('send-requests', socketData)
  }

  useEffect(() => {
    getAllExtrasFunc(extras)
  }, [])

  return (
    <>
      {isAdmin ? (
        <AdminMain />
      ) : (
        <div className="generalContainerVerviaje">
          <div className="sideBarVerviaje">
            <SideBar />
          </div>
          <div className="divContentVerviaje">
            <div className="destino-picture-container">
              <img src="" className="destino-pictureVerviaje" />
            </div>

            <div className="contentVerviaje">
              <p className="titleVerviaje">{destination}</p>
              <Link to={`/verperfil/${id_user1}/${name}`} className="link">
                <p className="usernameVerviaje">{name}</p>
              </Link>

              <div>
                <p className="info">
                  Se comparten los gastos de{' '}
                  <a className="text1">{typeOfExpenses}</a>
                </p>
                <p className="info">
                  Máximo de personas en el viaje{' '}
                  <a className="text1"># {companions}</a>
                </p>
                <p className="info">
                  Gasto total aproximado <a className="text1">$ {expenses}</a>
                </p>
                <p className="info2">Requisitos extra:</p>

                <div className="rounded-container">
                  {extra ? extra.extra_commentary : 'No hay requisitos extra'}
                </div>
              </div>

              <div className="boton" onClick={handleSubmit}>
                <button className="rounded-button">
                  Solicitar unirse al viaje
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Verviajepage
