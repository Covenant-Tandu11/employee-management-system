import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus, faUserGroup, faCheck, faMinus, faBuilding } from '@fortawesome/free-solid-svg-icons'
import StatCard from '../components/StatCard'
import { useEmployees } from '../hooks/useEmployees'
import RecentlyAddedEmployees from '../components/RecentlyAddedEmployees'
import { Link } from 'react-router-dom'
import { getDepartments } from '../utils/employeeUtils'

const Dashboard = () => {
    const { employees} = useEmployees();
    const departments = getDepartments(employees)
    return (
        <>
            <main>
                <div className='relative flex items-center justify-between overflow-hidden rounded-2xl bg-accent-soft px-10 py-8 mb-5.5'>
                <div className='pointer-events-none absolute right-36 top-1/2'>
                    <div className='absolute size-17.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/60' />
                    <div className='absolute size-27.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/40' />
                    <div className='absolute size-37.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/25' />
                    <div className='absolute left-0 top-0 size-17.5 -m-8.75 animate-[spin_8s_linear_infinite] motion-reduce:animate-none'>
                        <span className='absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent' />
                    </div>
                </div>

                <div className='flex flex-col gap-2.5'>
                    <p className='uppercase font-bold text-xs text-primary'>People overview</p>
                    <h1 className='text-4xl font-bold text-primary'>Employee Management System</h1>
                    <p className='text-muted'>Track headcount, employee status, and recent hires.</p>
                </div>

                    <Link to="/addEmployees" className='relative z-10 w-fit cursor-pointer rounded-md bg-accent px-4 py-2 text-sm font-medium text-ink hover:bg-accent-hover'>
                        <FontAwesomeIcon icon={faPlus} className='mr-2' />
                        Add employee
                    </Link>
                </div>
                <section className='grid grid-cols-4 gap-5 mb-5.5'>
                    <StatCard icon={faUserGroup} label='Total employees' value={employees.length} caption='Accross the organization'/>
                    <StatCard icon={faCheck} label='Active' value={employees.filter(e => e.status === 'active').length} caption='93% of all employees'/>
                    <StatCard icon={faMinus} label='Inactive' value={employees.filter(e => e.status === 'inactive').length} caption='Accross the organization'/>
                    <StatCard icon={faBuilding} label='Department' value={departments.length} caption='Accross the organization'/>
                </section>
                <RecentlyAddedEmployees/>
            </main>
        </>
    )
}

export default Dashboard
