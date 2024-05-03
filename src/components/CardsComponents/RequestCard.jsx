import React from 'react'
import { Link } from "react-router-dom";

function RequestCard({nomb,app,app2,email, onClick}) {
    return (
        <>
        <div className="request-cards" onClick={onClick}>
            <p>Nombre del Usuario: {nomb}</p>
            <p>Apellido del usuario: {app}</p>
            <p>Segundo apellido del usuario: {app2}</p>
            <p>Email del usuario: {email}</p>
        </div>
        </>

    )
}

export default RequestCard