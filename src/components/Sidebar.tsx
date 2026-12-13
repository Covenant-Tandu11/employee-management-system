import '../index.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUserGroup, faTable, faUserPlus, faArrowRightFromBracket } from '@fortawesome/free-solid-svg-icons'
import { NavLink } from 'react-router-dom'

const links = [
    { to: '/', label: 'Dashboard', icon: faTable, end: true },
    { to: '/employees', label: 'Employees', icon: faUserGroup },
    { to: '/addEmployees', label: 'Add Employee', icon: faUserPlus },
]

interface SidebarProps {
    isOpen?: boolean
    onClose?: () => void
}

const Sidebar = (props: SidebarProps) => {
    void props
    return (
        <aside className="lg:h-screen hidden bg-primary lg:w-60 lg:fixed lg:top-0 lg:left-0 lg:flex lg:flex-col lg:justify-between lg:p-4 lg:text-white">
            <div className='flex flex-col gap-13'>
                <div className='flex gap-3 items-center justify-center'>
                    <FontAwesomeIcon className='bg-accent p-2 rounded-md ' icon={faUserGroup}/>
                    <div>
                        <h2 className='text-xl font-bold'>PeopleOps</h2>
                        <p className='font-medium text-xs text-text-muted'>Employee Management</p>
                    </div>  
                </div>
                <div>
                    <p className='text-text-muted text-xs font-bold uppercase mb'>Workspace</p>
                    <ul className='flex flex-col gap-1.25'>
                        {links.map(({ to, label, icon, end }) => (
                            <li key={to}>
                                <NavLink
                                    to={to}
                                    end={end}
                                    className={({ isActive }) =>
                                        `group flex items-center gap-3 rounded-sm p-[13.5px] hover:bg-nav-hover ${isActive ? 'bg-nav-hover' : ''}`
                                    }
                                >
                                    <FontAwesomeIcon icon={icon} className='group-hover:text-accent-hover group-[.active]:text-accent-hover' />
                                    <span>{label}</span>
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className='flex flex-col gap-4.5'>
                <hr className='text-soft'/>
                <div>
                    <p className='font-semibold text-sm'>People Operations</p>
                    <p className='text-text-muted font-normal text-sm'>Admin Workspace</p>
                </div>
                <p className='cursor-pointer text-base font-medium flex gap-3 items-center'>
                    <FontAwesomeIcon icon={faArrowRightFromBracket}/>
                    <span>Logout</span>
                </p>
            </div>
        </aside>
    )
}

export default Sidebar
