import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
    faPlus,
    faMagnifyingGlass,
    faWarning,
    faTrash,
    faEye,
    faPen
} from '@fortawesome/free-solid-svg-icons'
import { useNavigate, Link } from 'react-router-dom'
import { useEmployees } from '../hooks/useEmployees'
import SkeletonRow from '../components/SkeletonRow'
import ErrorScreen from '../components/ErrorScreen'
import { useState } from 'react'
import ConfirmationModal from '../components/ConfirmationModal'
import Pagination from '../components/Pagination'

const PAGE_SIZE = 7

const Employees = () => {
    const navigate = useNavigate();
    const { employees, loading, error, refetch } = useEmployees()
    const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null)
    const [isOpen, setIsOpen] = useState(false)
    const [query, setQuery] = useState('')
    const [currentPage, setCurrentPage] = useState(1)

    const filteredEmployees = employees.filter((employee) => {
        const searchTerm = query.toLowerCase().trim()
        const fullName = `${employee.firstName} ${employee.lastName}`.toLowerCase()
        const email = employee.email.toLowerCase()
        return fullName.includes(searchTerm) || email.includes(searchTerm)
    })

    const totalPages = Math.max(1, Math.ceil(filteredEmployees.length / PAGE_SIZE))
    const safePage = Math.min(currentPage, totalPages)
    const startIndex = (safePage - 1) * PAGE_SIZE
    const paginatedEmployees = filteredEmployees.slice(startIndex, startIndex + PAGE_SIZE)

    const PageHeader = (
        <div className='mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:mb-10'>
            <div className='flex flex-col gap-1'>
                <p className='text-xs font-bold uppercase tracking-widest text-primary'>
                    Directory
                </p>
                <h2 className='text-2xl font-bold text-ink sm:text-3xl lg:text-4xl'>
                    Employees
                </h2>
                <p className='text-sm text-muted sm:text-base'>
                    Find and manage employee records.
                </p>
            </div>

            <Link 
                to="/addEmployees"
                className="inline-flex h-11 w-full items-center justify-center rounded-sm bg-accent px-4 text-sm font-medium text-ink transition-all hover:bg-accent-hover sm:w-fit"
            >
                <FontAwesomeIcon icon={faPlus} className='mr-2' />
                Add employees
            </Link>
        </div>
    )

    if (loading) {
        return (
            <div>
                {PageHeader}
                <div className='overflow-x-auto rounded-2xl border border-border bg-white'>
                    <table className='w-full text-left'>
                        <thead className='border-b border-border bg-bg'>
                            <tr>
                                {['ID', 'Full Name', 'Email', 'Department', 'Position', 'Status', 'Actions'].map((heading) => (
                                    <th key={heading} className='whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500'>
                                        {heading}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody className='divide-y divide-border'>
                            {Array.from({ length: PAGE_SIZE }).map((_, index) => (
                                <SkeletonRow key={index} />
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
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
        <div>
            {PageHeader}

            <div className='mb-5 flex w-full gap-3'>
                <div className='flex w-full items-center rounded-md border border-border bg-white px-2 focus-within:border-primary'>
                    <FontAwesomeIcon icon={faMagnifyingGlass} className='mx-2 text-muted/50' />
                    <input
                        type="text"
                        placeholder="Search by name or email"
                        className='h-11.5 w-full flex-1 text-sm outline-none sm:text-base'
                        value={query}
                        onChange={(e) => {
                            setQuery(e.target.value)
                            setCurrentPage(1)
                        }}
                    />
                </div>
            </div>

            <div className='overflow-x-auto rounded-2xl border border-border bg-white'>
                <table className="w-full text-left text-sm">
                    <thead className='border-b border-border bg-bg'>
                        <tr>
                            {['ID', 'Full Name', 'Email', 'Department', 'Position', 'Status', 'Actions'].map((heading) => (
                                <th key={heading} className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
                                    {heading}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody className='divide-y divide-border [&_td]:whitespace-nowrap [&_td]:px-4 [&_td]:py-3.5'>
                        {filteredEmployees.length === 0 ? (
                            <tr>
                                <td colSpan={7} className='py-8 text-center text-muted'>
                                    No employees found.
                                </td>
                            </tr>
                        ) : (
                            paginatedEmployees.map((employee) => (
                                <tr key={employee.id} className='transition-colors hover:bg-bg/50'>
                                    <td className='text-muted'>{employee.id}</td>
                                    <td className='font-medium text-ink'>{employee.firstName} {employee.lastName}</td>
                                    <td className='text-muted'>{employee.email}</td>
                                    <td className='text-muted'>{employee.department}</td>
                                    <td className='text-muted'>{employee.position}</td>
                                    <td>
                                        <span className={`
                                            inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize
                                            ${employee.status === 'active'
                                                ? 'bg-primary text-white'
                                                : 'bg-muted text-white'}
                                        `}>
                                            {employee.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className='flex items-center gap-2'>
                                            <Link 
                                                to={`/employees/${employee.id}`}
                                                className='inline-flex size-8 items-center justify-center rounded-sm bg-primary-soft text-primary'
                                                aria-label="View employee"
                                            >
                                                <FontAwesomeIcon icon={faEye} />
                                            </Link>
                                            <button
                                                type="button"
                                                onClick={() => navigate(`/employees/${employee.id}/edit`)}
                                                className='inline-flex size-8 cursor-pointer items-center justify-center rounded-sm bg-primary-soft text-primary'
                                                aria-label="Edit employee"
                                            >
                                                <FontAwesomeIcon icon={faPen} />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setSelectedEmployeeId(employee.id)
                                                    setIsOpen(true)
                                                }}
                                                className='inline-flex size-8 cursor-pointer items-center justify-center rounded-sm bg-danger-soft text-danger'
                                                aria-label="Delete employee"
                                            >
                                                <FontAwesomeIcon icon={faTrash} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>

                {filteredEmployees.length > 0 && (
                    <Pagination
                        page={safePage}
                        totalPages={totalPages}
                        totalItems={filteredEmployees.length}
                        pageSize={PAGE_SIZE}
                        onPageChange={setCurrentPage}
                    />
                )}
            </div>

            {isOpen && (
                <ConfirmationModal
                    isOpen={isOpen}
                    onClose={() => setIsOpen(false)}
                    employeeId={selectedEmployeeId}
                />
            )}
        </div>
    )
}

export default Employees