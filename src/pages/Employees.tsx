import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
    faPlus,
    faMagnifyingGlass,
    faWarning,
    faTrash,
    faEye,
    faPen
} from '@fortawesome/free-solid-svg-icons'
import { useNavigate } from 'react-router-dom'
import { useEmployees } from '../hooks/useEmployees'
import SkeletonRow from '../components/SkeletonRow'
import ErrorScreen from '../components/ErrorScreen'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import ConfirmationModal from '../components/ConfirmationModal'

const Employees = () => {
    const navigate = useNavigate();
    const { employees, loading, error, refetch } = useEmployees()
    const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null)
    const [isOpen, setIsOpen] = useState(false)
    const [query, setQuery] = useState('')
    
    const filteredEmployees = employees.filter((employee) => {
        const searchTerm = query.toLowerCase().trim()

        const fullName = `${employee.firstName} ${employee.lastName}`.toLowerCase()
        const email = employee.email.toLowerCase()
        return (
            fullName.includes(searchTerm) ||
            email.includes(searchTerm)
        )
    })

    if (loading) {
        return (
            <main>
                <div className='flex justify-between items-center mb-12.5'>
                    <div className='flex flex-col gap-1'>
                        <p className='text-xs tracking-widest font-bold uppercase text-primary'>
                            Directory
                        </p>
                        <h2 className='font-bold text-4xl text-ink'>
                            Employees
                        </h2>
                        <p className='text-muted'>
                            Find and manage employee records.
                        </p>
                    </div>
                </div>

                <div className='overflow-x-auto'>
                    <table className='w-full border bg-white border-border rounded-2xl'>
                        <thead className='bg-bg'>
                            <tr>
                                {['ID', 'Full Name', 'Email', 'Department', 'Position', 'Status', 'Actions'].map((heading) => (
                                    <th key={heading} className='px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500'>
                                        {heading}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody>
                            {Array.from({ length: 7 }).map((_, index) => (
                                <SkeletonRow key={index} />
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        )
    }

    if (error) {
        return (
            <ErrorScreen
                icon={faWarning}
                caption="Oops! Something went wrong."
                message="We couldn't load your employees. Please try again."
                button='Retry'
                onRetry={refetch}
            />
        )
    }
    
    return (
        <>
            <main>
                <div className='flex justify-between items-center mb-12.5'>
                    <div className='flex flex-col gap-1 justify-center'>
                        <p className='text-xs tracking-widest font-bold uppercase text-primary'>
                            Directory
                        </p>
                        <h2 className='font-bold text-4xl text-ink'>
                            Employees
                        </h2>
                        <p className='text-muted'>
                            Find and manage employee records.
                        </p>
                    </div>

                    <button className="bg-accent hover:bg-accent-hover h-11 w-40 cursor-pointer transition-all rounded-sm">
                        <FontAwesomeIcon icon={faPlus} className='mr-2' />
                        Add employees
                    </button>
                </div>

                <div className='w-full flex gap-3 mb-5'>
                    <div className='w-full flex items-center bg-white border border-border rounded-md px-1'>
                        <FontAwesomeIcon icon={faMagnifyingGlass} className='text-muted/50 mx-2' />
                        <input
                            type="text"
                            placeholder="Search by name or email"
                            className='w-127.5 outline-none rounded-md h-11.5'
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </div>
                </div>

                <div className='overflow-x-auto'>
                    <table className="w-full border bg-white border-border rounded-2xl">
                        <thead className='bg-bg'>
                            <tr>
                                {['ID', 'Full Name', 'Email', 'Department', 'Position', 'Status', 'Actions'].map((heading) => (
                                    <th key={heading} className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                                        {heading}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody className='[&_td]:px-4 [&_td]:py-3 [&_td]:whitespace-nowrap'>

                            {filteredEmployees.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className='text-center py-6 text-muted'>
                                        No employees found.
                                    </td>
                                </tr>
                            ) : (
                                filteredEmployees.map((employee) => (
                                    <tr key={employee.id}>
                                        <td>{employee.id}</td>
                                        <td>{employee.firstName + ' ' + employee.lastName}</td>
                                        <td>{employee.email}</td>
                                        <td>{employee.department}</td>
                                        <td>{employee.position}</td>
                                        <td>
                                            <span className={`
                                                px-2.25 py-0.5 rounded-full
                                                ${employee.status === 'active'
                                                    ? 'bg-primary text-white'
                                                    : 'bg-muted text-white'}
                                            `}>
                                                {employee.status}
                                            </span>
                                        </td>
                                        <td>
                                            <div className='flex gap-1 items-center'>
                                                <Link to={`/employees/${employee.id}`}>
                                                    <FontAwesomeIcon className='bg-primary-soft text-primary p-1 rounded-sm cursor-pointer' icon={faEye}/>
                                                </Link>
                                                <FontAwesomeIcon className='bg-primary-soft text-primary p-1 rounded-sm cursor-pointer' onClick={() => {navigate(`/employees/${employee.id}/edit`)}} icon={faPen}/>
                                                <FontAwesomeIcon className='bg-danger-soft text-danger p-1 rounded-sm cursor-pointer' onClick={() => {setSelectedEmployeeId(employee.id) 
                                                    setIsOpen(true)}} icon={faTrash}/>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}

                        </tbody>
                    </table>
                </div>
            </main>
            {isOpen && selectedEmployeeId && (
            <ConfirmationModal
                id={selectedEmployeeId}
                onClose={() => {
                    setIsOpen(false)
                    setSelectedEmployeeId(null)
                }}
            />
        )}
        </>
    )
}

export default Employees