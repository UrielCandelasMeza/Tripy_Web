import React from 'react'

function ComentsUsersCards({
    email,
    userName,
    comentario,
    className,
    onClick
}) {

    return (
        <div className={className} >
            <p onClick={onClick}>{userName}</p>
            <p>{email}</p>
            <p>{comentario}</p>
        </div>
    )
}

export default ComentsUsersCards