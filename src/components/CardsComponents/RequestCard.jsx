import React from 'react'
import { Link } from "react-router-dom";

function RequestCard({text}) {
    return (
        <>
        <div className="request-cards">
            <Link className="linkCard" to="/seeRequest">
            <p>Nombre del Usuario: {text}</p>
            <p>Apellido del usuario: {text}</p>
            <p>Segundo apellido del usuario: {text}</p>
            <p>Email del usuario: {text}</p>
            </Link>
        </div>
        </>

    )
}

export default RequestCard