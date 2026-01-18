import React from 'react'
import Message from './Message'
import MessageInput from './MessageInput'

 function ChatArea() {
  return (
    <div className='chat-area'>
        <div className='chat-header'></div>
        <div className='messages'>
            <Message text="Hello bot!" sent />
            <Message text="Hi there!" received />
        </div>
        <MessageInput />
        


    </div>
  )
}
export default ChatArea;
