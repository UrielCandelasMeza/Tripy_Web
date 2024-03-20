import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import "../../scss/Chat.scss";

function Contacts({ contacts, changeChat }) {
  const { user } = useAuth();
  const [currentSelected, setCurrentSelected] = useState(undefined);
  const changeCurrentChat = (index, contact) => {
    setCurrentSelected(index);
    changeChat(contact);
  };

  return (
    <div className="contact-list">
      {contacts?.map((contact, index) => (
        <div
          className="contact"
          key={index}
          onClick={() => changeCurrentChat(index, contact)}
        >
          <img className="profile-picture-contacts" src={contact.profileImg} />
          <div className="contact-content">
            <p className="contact-list-name">{contact.name}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Contacts;
