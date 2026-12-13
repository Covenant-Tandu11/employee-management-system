import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import { Outlet } from 'react-router-dom'

const DashboardLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false)

    return (
        <>
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <Header onMenuClick={() => setSidebarOpen(true)} />
            <main className='mt-16 px-4 py-6 sm:px-6 lg:ml-60 lg:mt-18 lg:px-10 lg:py-8'>
                <Outlet />
            </main>
        </>
    )
}

export default DashboardLayout
