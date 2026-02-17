import { useState } from 'react'
import { Chatbot } from 'supersimpledev'
import './chatInput.css';

export function ChatInput({ chatMessages, setChatMessages }) {  // this are funtions  
  const [inputText, setInputText] = useState('');
  
  function saveInputText(event) {
    setInputText(event.target.value);
  }

  function sendMessage() {
    const newChatMessages = [
      ...chatMessages,       // ... is a spread oprator it is used to copy data
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID()
      }                
    ];

    setChatMessages(newChatMessages);

    const response = Chatbot.getResponse(inputText);
    setChatMessages([
      ...newChatMessages,       // ... is a spread oprator it is used to copy data
      {
        message: response,
        sender: 'robot',
        id: crypto.randomUUID()
      }                
    ]);

    setInputText('');
  }
  
  return ( // this is to return the html or JSX
    <div className="chat-input-container">
      <input
        placeholder="Send a message to Chatbot"
        size="30" 
        onChange={saveInputText}
        value={inputText}
        className="chat-input"
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            sendMessage();
          }
        }}
      />
      <button onClick={sendMessage} className="send-button">send</button>
    </div>
  );
}