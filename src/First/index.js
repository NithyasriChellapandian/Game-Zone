import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
//import App from './App';
import reportWebVitals from './reportWebVitals';

// import UI from './First/Reducer/UI';

// import CLassComponent from './First/CLassComponent';
// import Controlled from './First/Controlled';
// import Uncontrolled from './First/Uncontrolled';
// import Form from './First/Form';
// import Register from './First/Register';
// import Login from './First/Login';
// import N from './First/N';
//import Jsx from './First/Jsx';

import Main from './Reducer/Main';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // <React.StrictMode>
  <>
   {/* <UI/> */}
   
   <Main/>
</>

);


// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
