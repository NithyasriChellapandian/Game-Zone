import React from 'react'

const Text = () => {

    const text="Hello Nithi";
    const Speak=()=>{
    const voice=new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(voice);
    }
  return (
    <div>
      <button onClick={Speak}>Speak</button>
    </div>
  )
}

export default Text
