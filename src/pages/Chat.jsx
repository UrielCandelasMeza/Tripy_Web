import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { IoSearch, IoFilter, IoHomeOutline } from "react-icons/io5";
import { io } from "socket.io-client";
import { useUser } from "../context/UsersContext";
import { useAuth } from "../context/AuthContext";
import Contacts from "../components/Chat/Contacts";
import ChatContainer from "../components/Chat/ChatContainer";
import MainPage from "../components/Chat/MainPage";
import LoadingPage from "../components/Loading/LittleLoading";

import "../scss/Chat.scss";

function Chat() {
	const socket = useRef();
	const { user } = useAuth();
	const { getUserContacts, contacts, loading } = useUser();
	const [currentChat, setCurrentChat] = useState(undefined);
	const host = import.meta.env.VITE_SOCKET_SERVER;

	useEffect(() => {
		if (user) {
			console.log("Attempting to connect to socket server at:", host);
			socket.current = io(host, {
				withCredentials: true,
			});
			socket.current.on("connect", () => {
				console.log("Connected to socket server:", socket.current.id);
				socket.current.emit("add-user", user.id);
			});
			socket.current.on("connect_error", (error) => {
				console.error("Connection error:", error);
			});
		}
	}, [user]);

	const handleChatChange = (chat) => {
		setCurrentChat(chat);
	};

	useEffect(() => {
		if (user) {
			getUserContacts(user.id);
		}
	}, []);

	return (
		<>
			<div className='container-general'>
				<div className='container-contacts'>
					<div className='options-contacts'>
						<div className='opt'>
							<div className='left-opt'>
								<img className='profile-Picture' src={user.profileImg} />
							</div>
							<div className='right-opt'>
								<Link to='/main' className='link'>
									<IoHomeOutline className='homeIconChat' />
								</Link>
							</div>
						</div>
						<div className='search-contact'>
							<div className='search-container'>
								<IoSearch className='search-Icon' />
								<input
									type='text'
									className='search-contact-input'
									placeholder='Buscar'
								/>
							</div>
							<IoFilter className='filter-Icon' />
						</div>
					</div>
					{loading ? (
						<LoadingPage />
					) : (
						<Contacts contacts={contacts} changeChat={handleChatChange} />
					)}
				</div>
				{currentChat === undefined ? (
					<MainPage />
				) : (
					<div className='container-chat'>
						<div className='options'>
							<div className='left-options'>
								<img
									className='profile-picture-contact'
									src={currentChat ? currentChat?.profileImg : ""}
								/>
								<h3 className='contact-name'>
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
