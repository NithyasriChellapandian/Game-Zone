import React,{useState} from 'react'
import Context from './Context'
import Fourth from './Fourth'
import Second1 from './Second1';
const Provider = () => {
    const [theme, setTheme] = useState("Light");
  const [count, setCount] = useState(0);
  const [theme2,setTheme2] = useState("")
    const [user,setUser] = useState("")
        const [isLoggedIn,setIsLoggedIn] = useState(false)
  return (
    
    <div>
      <Context.Provider value={{user,setUser,isLoggedIn,setIsLoggedIn,count,setCount,theme,setTheme,theme2,setTheme2}}>
        <Second1/>
<Fourth/>
      </Context.Provider>
    </div>
  )
}

export default Provider
