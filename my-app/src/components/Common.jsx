
import { Outlet } from 'react-router-dom'
import Secondnavbar from './Secondnavbar'

const common = () => {
  return (
    <div>
        <Secondnavbar/>
        <Outlet/>
    </div>
  )
}

export default common