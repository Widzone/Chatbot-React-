import { useState } from 'react'
import { ChatInput } from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import './App.css'


function App() {        // using this compenent instead of using the app veriable which i am going to coment out 
  const [chatMessages, setChatMessages] = useState([{
    message: 'hellochatbot',
    sender: 'user',
    id: 'id1'
    }, {
    message: 'Hello! How can I help you?',
    sender: 'robot',
    id: 'id2'
    }, {
    message: 'can you get me todays date',
    sender: 'user',
    id: 'id3'
    }, {
    message: 'today is january 23',
    sender:'robot',
    id: 'id4'
  }]);
  // const [chatMessages, setChatMessages] = array;  // and the code above this is shortcut of the shortcut.
  // const chatMessages = array[0];     // the code above is shortcut for this code
  // const setChatMessages = array[1];  // use this function to update the data this is known as Updater function


  return (
      <div className="app-container">
      {/* this place is for runing the fucntions */}
      <ChatMessages
        chatMessages={chatMessages}
      />
      <ChatInput 
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      /> {/* {ChatInput()} full version */}  
    </div>
  );
}

export default App