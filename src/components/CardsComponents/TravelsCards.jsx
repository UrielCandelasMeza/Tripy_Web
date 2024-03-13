import React from 'react'
import '../../scss/TravelCard.scss'

function TravelsCards({ src, nombDestino, className, onClick }) {
  return (
    <>
      <div className="divTravelCard">
        <div className="divTravelCardImg" onClick={onClick}>
          <img src={src} className="imgTravelCard" onClick={onClick}></img>
        </div>
        <p className="pTravelCard">{nombDestino}</p>
      </div>
    </>
  )
}

export default TravelsCards
