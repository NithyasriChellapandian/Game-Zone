import React, { Component } from 'react'

export class child extends Component {
  constructor(){
        super();
        this.state={
            count:0
        }
      }
      handleIncrement=()=>[
        this.setState({count:this.state.count+1})
      ]

  render() {
    
    return (
      <div>
       <h1> {this.state.count}</h1>
       <button onClick={this.handleIncrement}>Increment</button>
      </div>
    )
  }
}

export default child
