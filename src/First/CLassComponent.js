import React, { Component } from 'react'
// import '../First/De.css';
import style from "../First/Nithi.module.css";
export class CLassComponent extends Component {
     constructor(state){
        super(state);
        this.state={
            count:0
        }
      }
      handleIncrement=()=>[
        this.setState({count:this.state.count+1})
      ]
  render() {
    return (
      <>
      <style>
        {`
          .container{
            background-color:brown;
            text-align:center
            border-radius:10px;
            padding:20px;

          }
       `}
      </style>
      <center>
      <div className={style.container}>
         <h1> DATE {this.state.count}</h1>
       <button onClick={this.handleIncrement}>Increment</button>
      </div>
      </center>
      </>
    )
  }
}

export default CLassComponent
