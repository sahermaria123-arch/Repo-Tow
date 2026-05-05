
import ChildFive from './ChildFive';
import Alyas from './Context';


const LearnUseContext = () => {
    const name = "saher";
    const age = 20;

  return (
    <div>
      <Alyas.Provider value={name}/>
      <ChildFive/>
      <Alyas.Provider/>
    </div>
  )
}

export default LearnUseContext;
