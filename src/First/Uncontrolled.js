import React,{useRef} from 'react'

const Uncontrolled = () => {
    const UserRef=useRef(null);
        const PassRef=useRef(null);
        const handlesubmit=()=>{
alert(`${UserRef.current.value} and ${PassRef.current.value}`)
        }


  return (
    <form onsubmit={handlesubmit}>
    <div>
        <input type='text' ref={UserRef} id='email' placeholder='Enter the Name'></input>
                <input type='text' ref={PassRef} id='pass' placeholder='Enter the password'></input>
<button type='submit'>submit</button>
    </div>
    </form>
  )
}

export default Uncontrolled
