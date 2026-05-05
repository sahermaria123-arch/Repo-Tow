import React, {useContext} from 'react'
import Alyas from './Context';


const ChildFive = ()=> {
    const xyz=useContext(Alyas);
  return (
    <div>
      <h1> My name is {xyz} and My age is {xyz} </h1> 
    </div>
  )
}

export default ChildFive
