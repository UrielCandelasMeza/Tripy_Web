import { useState, useEffect, useRef } from "react";
import {
  useParams,
  useNavigate,
  Link,
  useRouteLoaderData,
} from "react-router-dom";

import "../scss/Chat.scss";

import {
  IoAddOutline,
  IoVideocamOutline,
  IoCallOutline,
  IoSearch,
  IoFilter,
} from "react-icons/io5";
import { LuSendHorizonal } from "react-icons/lu";
import { IoHomeOutline } from "react-icons/io5";
import { useTravels } from "../context/TravelsContext";
import { useAuth } from "../context/AuthContext";
import { io } from "socket.io-client";
import Contacts from "../components/Chat/Contacts";
import ChatContainer from "../components/Chat/ChatContainer";
import MainPage from "../components/Chat/MainPage";

function Chat() {
  const socket = useRef();
  const { user, getUserContacts, contacts } = useAuth();
  const [currentChat, setCurrentChat] = useState(undefined);
  const host = "http://localhost:3000";

  useEffect(() => {
    if (user) {
      socket.current = io(host);
      socket.current.emit("add-user", user.id);
    }
  }, [user]);

  const handleChatChange = (chat) => {
    setCurrentChat(chat);
  };

  useEffect(() => {
    getUserContacts(user ? user.id : 0);
  }, []);

  return (
    <>
      <div className="container-general">
        <div className="container-contacts">
          <div className="options-contacts">
            <div className="opt">
              <div className="left-opt">
                <img className="profile-Picture" />
              </div>
              <div className="right-opt">
                <Link to="/main" className="link">
                  <IoHomeOutline className="homeIconChat" />
                </Link>
              </div>
            </div>
            <div className="search-contact">
              <div className="search-container">
                <IoSearch className="search-Icon" />
                <input
                  type="text"
                  className="search-contact-input"
                  placeholder="Search or start a new chat"
                />
              </div>
              <IoFilter className="filter-Icon" />
            </div>
          </div>
          <Contacts contacts={contacts} changeChat={handleChatChange} />
        </div>
        {currentChat === undefined ? (
          <MainPage />
        ) : (
          <div className="container-chat">
            <div className="options">
              <div className="left-options">
                <img className="profile-picture-contact" />
                <h3 className="contact-name">
                  {currentChat != undefined
                    ? currentChat.name
                    : "Seleccione un contacto"}
                </h3>
              </div>
            </div>
            <ChatContainer currentChat={currentChat} socket={socket} />
          </div>
        )}
      </div>
    </>
  );
}

export default Chat;
