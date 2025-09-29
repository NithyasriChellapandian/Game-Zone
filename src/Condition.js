import React from 'react'

const Condition = () => {
    const check=false;
      return (
    <div>
      <h1>
{check && <p>This is True Condition</p>} 
</h1>   
</div>
  )
}

export default Condition
