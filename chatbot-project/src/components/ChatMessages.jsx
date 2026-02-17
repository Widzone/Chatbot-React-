import { useRef, useEffect } from 'react';
import { ChatMessage } from './ChatMessage';
import './ChatMessages.css';

function ChatMessages({chatMessages}) {         // useState is used to chnage the state so we can add array directly to html
  const chatMessagesRef = useRef(null,);
  
  useEffect(() => {
    const containerlem = chatMessagesRef.current
    if (containerlem) {
      containerlem.scrollTop = containerlem.scrollHeight;
    }
  }, [chatMessages]);    //this is dependency array it is used to avoid running too often

  return (
    <div className="chat-messages-container" ref={chatMessagesRef}>
      {chatMessages.map((chatMessage) => {         // .map is gives a new value everytimes it runs the new value will be saved in the para chatMessage
        return (
          <ChatMessage 
            message={chatMessage.message}
            sender={chatMessage.sender}
            key={chatMessage.id}
          />
        );
      })}
    </div>
  );
}

export default ChatMessages;