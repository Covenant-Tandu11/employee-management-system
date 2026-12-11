import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import { Outlet } from 'react-router-dom'

const DashboardLayout = () => {
    return (
        <>
            <Sidebar/>
            <Header/>
            <main className='ml-60 mt-18 py-8 px-10'>
                <Outlet/>
            </main>
        </>
    )
}

export default DashboardLayout
