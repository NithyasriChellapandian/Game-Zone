import React, { useState } from 'react'

const Environment = () => {
    const api = process.env.REACT_APP_API_KEY;
    const authApi = process.env.REACT_APP_AUTH_API_KEY;
    const theme = process.env.REACT_APP_THEME; 

    const [toggle, setToggle] = useState(theme);

    const handleToggle = () => {
        setToggle(toggle === "DARK" ? "LIGHT" : "DARK");
    };

    return (
        <div style={{ backgroundColor: toggle === "DARK" ? "brown" : "bisque" }}>
            <h1>Environmental Variable</h1>
            <p>API URL: {api}</p>
            <p>AUTH URL: {authApi}</p>
            <button onClick={handleToggle}>THEME</button>
        </div>
    )
}

export default Environment