import React, { Component } from 'react'

export class Class extends Component {
    constructor(){
        super();
        this.state={
            value:0
        }
    }
    componentDidMount(){
        console.log("React Component Initailized");

    }
    componentDidUpdate(){
        console.log("State Value Update");
    }
    componentWillUnmount(){
        console.log("Remove the Dom");
    }
  render() {
    return (
      <div>
        <h1>{this.state.value}</h1>
        <button onClick={()=>this.setState({value:this.state.value+1})}>Increment</button>
      </div>
    )
  }
}

export default Class

