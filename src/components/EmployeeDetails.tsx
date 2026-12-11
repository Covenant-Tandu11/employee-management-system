import { faUser, faWarning } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useParams } from 'react-router-dom'
import type { Employee } from '../types/employee'
import { useEffect, useState } from 'react'
import { getEmployee } from '../services/employeeServices'
import ErrorScreen from './ErrorScreen'
import ConfirmationModal from './ConfirmationModal'

const EmployeeDetails = () => {
    const { id } = useParams();
    const [employee, setEmployee] = useState<Employee | null>(null);
    const [isOpen, setIsOpen] = useState(false)

    useEffect(() => {
        if(!id) return
        getEmployee(id).then(setEmployee)
    }, [id])
    if(!employee){
        return <ErrorScreen caption='Loading Employees' message='Hold on...' icon={faWarning}/>
    }
    return (
        <>
            <main>
                <div className='flex flex-col gap-2.25 mb-6.5'>
                    <p className='text-primary uppercase text-xs font-bold tracking-widest'>Employee Records</p>
                    <h2 className='text-ink text-[38px] font-bold'>Employees Details</h2>
                    <p className='text-muted '>View contact and employee information.</p>
                </div>
                <div className='bg-white w-full p-6.5 rounded-md border mb-8.75 border-border'>
                    <div className='flex justify-between items-center'>
                        <div className='flex items-center gap-1.5'>
                            <FontAwesomeIcon className='bg-primary-soft p-4 rounded-full  text-primary' icon={faUser}/>
                            <div>
                                <h2 className='font-bold text-2xl'>{employee.firstName}  {employee.lastName}</h2>
                                <p className='text-muted'>{employee.position}</p>
                            </div>
                        </div>
                        <div className='flex gap-3 items-center'>
                            <span className='px-4 py-1.5 text-white rounded-full bg-primary'>{employee.status}</span>
                            <button className='font-semibold border px-6 py-2 border-border cursor-pointer text-primary rounded-md'>Edit</button>
                            <button className='bg-danger-soft border px-6 py-2 cursor-pointer border-danger text-danger rounded-md font-semibold' onClick={() => setIsOpen(true)}>Delete</button>
                        </div>
                    </div>
                    <div className='mb-5.25'>
                        <h2 className='font-bold text-[20px]'>Contact Information</h2>
                        <div className='flex items-center w-full'>
                            <div className='w-[50%]'>
                                <label htmlFor="first_name" className='text-[14px] font-medium text-muted'>First Name</label>
                                <h3 id='first_name' className='font-semibold '>{employee.firstName}</h3>
                            </div>
                            <div className='w-[50%]'>
                                <label htmlFor="last_name" className='text-[14px] font-medium text-muted'>Last Name</label>
                                <h3 id='last_name' className='font-semibold '>{employee.lastName}</h3>
                            </div>
                        </div>
                        <div className='w-full flex items-center'>
                            <div className='w-[50%]'>
                                <label htmlFor="email_address" className='text-[14px] font-medium text-muted'>Email</label>
                                <h3 id='email_address' className='font-semibold '>{employee.email}</h3>
                            </div>
                            <div className='w-[50%]'>
                                <label htmlFor="phone_number" className='text-[14px] font-medium text-muted'>Phone Number</label>
                                <h3 id='phone_number' className='font-semibold '>{employee.phoneNumber}</h3>
                            </div>
                        </div>
                    </div>
                    <hr className='text-border mb-5.25'/>
                    <div>
                        <h2>Employment information</h2>
                        <div className='w-full flex items-center'>
                            <div className='w-[50%]'>
                                <label htmlFor="department" className='text-[14px] font-medium text-muted'>Department</label>
                                <h3 id='department' className='font-semibold '>{employee.department}</h3>
                            </div>
                            <div className='w-[50%]'>
                                <label htmlFor="position" className='text-[14px] font-medium text-muted'>Position</label>
                                <h3 id='position' className='font-semibold '>{employee.position}</h3>
                            </div>
                        </div>
                        <div className='w-full flex items-center'>
                            <div className='w-[50%]'>
                                <label htmlFor="employment_date" className='text-[14px] font-medium text-muted'>Employment Date</label>
                                <h3 id='employment_date' className='font-semibold '>{employee.employmentDate}</h3>
                            </div>
                            <div className='w-[50%]'>
                                <label htmlFor="status" className='text-[14px] font-medium text-muted'>Status</label>
                                <h3 id='status' className='font-semibold '>{employee.status}</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            {(isOpen && id && <ConfirmationModal id={id}
                onClose={() => setIsOpen(false)}
            />)}
        </>
    )
}

export default EmployeeDetails
