import React, { useState, useEffect, useRef } from "react";
import "../../scss/Chat.scss";
import { useUser } from "../../context/UsersContext";
import { useAuth } from "../../context/AuthContext";
import {
  IoAddOutline,
  IoVideocamOutline,
  IoCallOutline,
  IoSearch,
  IoFilter,
} from "react-icons/io5";
import { BsEmojiLaughing } from "react-icons/bs";
import { LuSendHorizonal } from "react-icons/lu";

function ChatContainer({ currentChat, socket }) {
  const [message, setMessage] = useState("");
  const [arrivalMessage, setArrivalMessage] = useState(null);

  const { user } = useAuth();
  const { registerNewMessage, getMessages, messages, setMessages } = useUser();
  const chatContainerRef = useRef(null);

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    if (user) {
      const data = {
        id_user1: user.id,
        id_user2: currentChat.id,
      };
      getMessages(data);
    }
  }, [currentChat]);
  const handleSendMsg = async (event) => {
    event.preventDefault();
    if (user) {
      const data = {
        id_user1: user.id,
        id_user2: currentChat.id,
        message: message,
      };
      registerNewMessage(data);

      socket.current.emit("send-msg", {
        to: currentChat.id,
        from: user.id,
        message,
      });

      const msgs = [...messages];
      msgs.push({ fromSelf: true, message: message });
      setMessages(msgs);
      setMessage("");
      scrollToBottom();
    }
  };

  useEffect(() => {
    if (socket.current) {
      socket.current.on("msg-recieve", (msg) => {
        setArrivalMessage({ fromSelf: false, message: msg });
      });
    }
  }, []);
  useEffect(() => {
    scrollToBottom();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    arrivalMessage && setMessages((prev) => [...prev, arrivalMessage]);
    scrollToBottom();
  }, [arrivalMessage]);
  return (
    <>
      <div className="messages" ref={chatContainerRef}>
        <ul>
          {messages?.map((message, index) => (
            <li
              key={index}
              className={
                message.fromSelf === true ? "our-message" : "not-our-message"
              }
            >
              <span className="message-username">
                {message.fromSelf === true ? user.name : currentChat.name}
              </span>
              <span className="message-content">{message.message}</span>
              <span className="message-hour">{message.hour}</span>
            </li>
          ))}
        </ul>
      </div>
      <form onSubmit={handleSendMsg}>
        <div className="input-messages">
          <div className="left-messages">
            <BsEmojiLaughing className="emojiIconChat" />
            <IoAddOutline className="moreIconChat" />
          </div>
          <input
            type="text"
            className="new-message"
            placeholder="Type a message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <div className="right-messages">
            <button type="submit" className="btn-send">
              <LuSendHorizonal className="sendIconChat" />
            </button>
          </div>
        </div>
      </form>
    </>
  );
}

export default ChatContainer;
