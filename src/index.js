import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
//import App from './App';
import reportWebVitals from './reportWebVitals';
import Li from './First/Project.js/Li';

// import UI from './First/Reducer/UI';
// import Main from './First/Reducer/Main';
// import Environment from './First/Environment';

// import CLassComponent from './First/CLassComponent';
// import Controlled from './First/Controlled';
// import Uncontrolled from './First/Uncontrolled';
// import Form from './First/Form';
// import Register from './First/Register';
// import Login from './First/Login';
// import N from './First/N';
//import Jsx from './First/Jsx';






const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // <React.StrictMode>
  <>
   {/* <UI/> */}
   {/* <Provider/> */}
   {/* <Main /> */}
   {/* <Environment/> */}
   <Li/>
</>

);


// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
