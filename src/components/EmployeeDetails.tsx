import { faUser, faWarning } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useParams, useNavigate } from 'react-router-dom'
import type { Employee } from '../types/employee'
import { useEffect, useState } from 'react'
import { getEmployee } from '../services/employeeServices'
import ErrorScreen from './ErrorScreen'
import ConfirmationModal from './ConfirmationModal'

const EmployeeDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [employee, setEmployee] = useState<Employee | null>(null);
    const [isOpen, setIsOpen] = useState(false)

    useEffect(() => {
        if (!id) return
        getEmployee(id).then(setEmployee)
    }, [id])

    if (!employee) {
        return <ErrorScreen caption='Loading Employees' message='Hold on...' icon={faWarning} />
    }

    return (
        <>
            <div>
                <div className='mb-6 flex flex-col gap-1.5'>
                    <p className='text-xs font-bold uppercase tracking-widest text-primary'>Employee Records</p>
                    <h2 className='text-2xl font-bold text-ink sm:text-3xl lg:text-[38px]'>Employee Details</h2>
                    <p className='text-sm text-muted sm:text-base'>View contact and employee information.</p>
                </div>

                <div className='mb-8 w-full rounded-md border border-border bg-white p-4 sm:p-6.5'>
                    <div className='mb-6 flex flex-col gap-4 border-b border-border pb-6 md:flex-row md:items-center md:justify-between'>
                        <div className='flex items-center gap-3'>
                            <FontAwesomeIcon className='rounded-full bg-primary-soft p-3.5 text-primary sm:p-4' icon={faUser} />
                            <div>
                                <div className='flex flex-wrap items-center gap-2'>
                                    <h2 className='text-xl font-bold text-ink sm:text-2xl'>{employee.firstName} {employee.lastName}</h2>
                                    <span className={`rounded-full px-3 py-0.5 text-xs font-medium capitalize text-white ${
                                        employee.status === 'active' ? 'bg-primary' : 'bg-muted'
                                    }`}>
                                        {employee.status}
                                    </span>
                                </div>
                                <p className='text-sm text-muted sm:text-base'>{employee.position}</p>
                            </div>
                        </div>

                        <div className='flex w-full gap-2.5 sm:w-auto'>
                            <button
                                type="button"
                                onClick={() => navigate(`/employees/${employee.id}/edit`)}
                                className='flex-1 cursor-pointer rounded-md border border-border px-5 py-2 text-sm font-semibold text-primary transition hover:bg-primary-soft sm:flex-initial sm:px-6'
                            >
                                Edit
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsOpen(true)}
                                className='flex-1 cursor-pointer rounded-md border border-danger bg-danger-soft px-5 py-2 text-sm font-semibold text-danger transition hover:opacity-90 sm:flex-initial sm:px-6'
                            >
                                Delete
                            </button>
                        </div>
                    </div>

                    <div className='mb-6'>
                        <h3 className='mb-4 text-lg font-bold text-ink sm:text-[20px]'>Contact Information</h3>
                        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5'>
                            <div>
                                <p className='text-xs font-medium text-muted sm:text-[14px]'>First Name</p>
                                <p className='font-semibold text-ink'>{employee.firstName}</p>
                            </div>
                            <div>
                                <p className='text-xs font-medium text-muted sm:text-[14px]'>Last Name</p>
                                <p className='font-semibold text-ink'>{employee.lastName}</p>
                            </div>
                            <div>
                                <p className='text-xs font-medium text-muted sm:text-[14px]'>Email</p>
                                <p className='break-all font-semibold text-ink'>{employee.email}</p>
                            </div>
                            <div>
                                <p className='text-xs font-medium text-muted sm:text-[14px]'>Phone Number</p>
                                <p className='font-semibold text-ink'>{employee.phoneNumber}</p>
                            </div>
                        </div>
                    </div>

                    <hr className='mb-6 border-border' />

                    <div>
                        <h3 className='mb-4 text-lg font-bold text-ink sm:text-[20px]'>Employment Information</h3>
                        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5'>
                            <div>
                                <p className='text-xs font-medium text-muted sm:text-[14px]'>Department</p>
                                <p className='font-semibold text-ink'>{employee.department}</p>
                            </div>
                            <div>
                                <p className='text-xs font-medium text-muted sm:text-[14px]'>Position</p>
                                <p className='font-semibold text-ink'>{employee.position}</p>
                            </div>
                            <div>
                                <p className='text-xs font-medium text-muted sm:text-[14px]'>Employment Date</p>
                                <p className='font-semibold text-ink'>{employee.employmentDate}</p>
                            </div>
                            <div>
                                <p className='text-xs font-medium text-muted sm:text-[14px]'>Status</p>
                                <p className='font-semibold capitalize text-ink'>{employee.status}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {isOpen && id && (
                <ConfirmationModal
                    id={id}
                    onClose={() => setIsOpen(false)}
                />
            )}
        </>
    )
}

export default EmployeeDetails
