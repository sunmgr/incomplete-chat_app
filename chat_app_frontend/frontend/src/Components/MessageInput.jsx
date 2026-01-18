import React from 'react'
import { useState } from 'react'

function MessageInput() {
    const [inputValue, setInputValue] = useState('')
    const handleInputChange = (e) => {
        setInputValue(e.target.value)
    }   
    const handleSendMessage = () => {
        console.log("Message sent:", inputValue)
        setInputValue('')
    }
  return (
    <div className='message-input'>
        <textarea  className='message-input-textarea'
        placeholder="Type your message here..." 
        value={inputValue}
        onChange={handleInputChange}/>
    <button onClick={handleSendMessage}>Send</button>
    </div>
  )
}

export default MessageInput