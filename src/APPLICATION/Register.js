// import React, { useState } from 'react'
// import { useNavigate } from 'react-router-dom';
// const Register = () => {
//     const navigate=useNavigate();
//     const [email,setEmail]=useState("");
//     const[password,setPassword]=useState("");
//     const [emailerror,setEmailerror]=useState("");
//     const[passworderror,setPassworderror]=useState("");
//     const [confirmPassword, setConfirmPassword] = useState("");
//       const [dob, setDob] = useState("");
//       const [payment, setPayment] = useState("Credit Card");
//     const[message,setMessage]=useState("");
//     const emailcheck=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;


//     const handleS=(e)=>{
//         e.preventDefault();
//         setMessage("");
//         setEmailerror("");
//         setPassworderror("");


//         if(!email && !password){
//             setMessage("Form is Empty...");

//         }else if(!emailcheck.test(email)){
//             setEmailerror("Email must be invalid");
//         }else if(password.length<=6){ 
//             setPassworderror("Must be 6 character");
//         }else{
//              alert(`Register Sucessfully:${email} and ${password}`);
//         }
//     }
//     const handleNavigate=()=>{
//         navigate("/log");
//     }
//   return (
//     <div>
//         <center>
//         <h1>Register Form</h1>
//     <form onSubmit={handleS}>
//         <label>Email:</label>
//         {emailerror && <p style={{color:"blue"}}>{emailerror}</p>}
//         <input type="text" placeholder="Enter the Name" value={email}
//         onChange={(e)=>setEmail(e.target.value)}/>
//         <label>password:</label>
//         {passworderror && <p style={{color:"red"}}>{passworderror}</p>}
//         <input type="text" placeholder="Enter the password" value={password}
//         onChange={(e)=>setPassword(e.target.value)}/>
//         {message && <p style={{color:"blue"}}>{message}</p>}
//         <button type="submit">Submit</button>
//         <input 
//             type="password" 
//             placeholder="Confirm Password" 
//             value={confirmPassword} 
//             onChange={(e) => setConfirmPassword(e.target.value)} 
//             style={styles.input} 
//             required 
//           />
//           <input 
//             type="date" 
//             placeholder="Date of Birth" 
//             value={dob} 
//             onChange={(e) => setDob(e.target.value)} 
//             style={styles.input} 
//             required 
//           />
//           <select 
//             value={payment} 
//             onChange={(e) => setPayment(e.target.value)} 
//             style={styles.select} 
//             required
//           >
//             <option value="Credit Card">Credit Card</option>
//             <option value="Debit Card">Debit Card</option>
//             <option value="PayPal">PayPal</option>
//             <option value="UPI">UPI</option>
//           </select>
//     </form>
//     <button onClick={handleNavigate}>Move to Login</button>
//               <button type="submit" style={styles.button}>Register</button>

//     </center>
//     </div>
//   )
// }

// export default Register
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Reg() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [dob, setDob] = useState("");
  const [payment, setPayment] = useState("Credit Card");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    alert(`Registered:
Name: ${name}
Email: ${email}
DOB: ${dob}
Payment: ${payment}`);
  };

  return (
      <div>
        <h2>Register</h2>
        <form style={styles.form} onSubmit={handleSubmit}>
          <input 
            type="text" 
            placeholder="Full Name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            style={styles.input} 
            required 
          />
          <input 
            type="email" 
            placeholder="Email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            style={styles.input} 
            required 
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            style={styles.input} 
            required 
          />
          <input 
            type="password" 
            placeholder="Confirm Password" 
            value={confirmPassword} 
            onChange={(e) => setConfirmPassword(e.target.value)} 
            style={styles.input} 
            required 
          />
          <input 
            type="date" 
            placeholder="Date of Birth" 
            value={dob} 
            onChange={(e) => setDob(e.target.value)} 
            style={styles.input} 
            required 
          />
          <select 
            value={payment} 
            onChange={(e) => setPayment(e.target.value)} 
            style={styles.select} 
            required
          >
            <option value="Credit Card">Credit Card</option>
            <option value="Debit Card">Debit Card</option>
            <option value="PayPal">PayPal</option>
            <option value="UPI">UPI</option>
          </select>
          <button type="submit" style={styles.button}>Register</button>
        </form>
      </div>
  );
}
