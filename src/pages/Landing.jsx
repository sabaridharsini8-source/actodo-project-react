import Header from '../components/Header';
import Card from '../components/Card';
import TodoContainer from '../components/TodoContainer';
import { BrowserRouter,Route,Routes } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

function Landing()
{
    const data = useLocation()

    return(
        <div className="bg-black p-16">
      <div className="bg-[#EFEFEF] p-10 border rounded-md">
        {/**Header**/}
        <Header username={data.state.user}/>
        {/*card*/}
        <div className='flex justify-between gap-7 my-5 flex-wrap'>
          <Card bgColor={"#8272DA"} title={"23°"} subtitle={"Chennai"}/>
          <Card bgColor={"#FD6663"} title={"February"} subtitle={"11:17:30"}/>
          <Card bgColor={"#FCA201"} title={"Built Using"} subtitle={"React"}/>
        </div>
        {/*todocontainer*/}
        <TodoContainer/>
      </div>
    </div>
    )
}

export default Landing