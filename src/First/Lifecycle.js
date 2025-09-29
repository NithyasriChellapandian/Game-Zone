import React from 'react'

const Lifecycle= () => {

    const text="hii nithi";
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

export default Lifecycle
