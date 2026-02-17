import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/user.png';
import './ChatMessage.css';

export function ChatMessage({message, sender}) {  // also a function
  // const message = props.message;  // getting message from ChatMessage function in the app container using props
  // const sender = props.sender;
  // const { message, sender } = props;   // shortcut for above line  well there is ever a shortcut for this shortcut lol

  /*
    if (sender === 'robot') {
      return (
        <div>
          <img src="robot.png" width="50" />
          {message}
        </div>
      )
    }  // shortcut is below this code
  */

  return (                                             // thing to remember this is called guard oprator &&
    <div className={
      sender === 'user' ? 'chat-message-user' : 'chat-message-robot'
    }>
      {sender === 'robot' && (
        <img src={RobotProfileImage} className="chat-message-profile" />
      )}
      <div className="chat-message-text">
        {message}
      </div>
      {sender === 'user' && (
        <img src={UserProfileImage} className="chat-message-profile" />
      )}                                                {/* the bracats allow us to but the code in multiple line */}
    </div>
  );
}