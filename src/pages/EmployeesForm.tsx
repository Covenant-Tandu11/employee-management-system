import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useEmployees } from "../hooks/useEmployees"
import { type EmployeeFormData } from "../types/employee"
import { toast } from "sonner"

const EmployeesForm = () => {
    const [status, setStatus] = useState('active')
    const navigate = useNavigate();
    const { addEmployees } = useEmployees()

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const formData = new FormData(e.currentTarget)
        const employeeData: EmployeeFormData = {
            firstName: formData.get('first_name') as string,
            lastName: formData.get('last_name') as string,
            email: formData.get('email_address') as string,
            phoneNumber: formData.get('phone_number') as string,
            department: formData.get('department_name') as string,
            position: formData.get('position') as string,
            employmentDate: formData.get('employee_date') as string,
            status: formData.get('status') as 'active' | 'inactive'
        }
        try {
            await addEmployees(employeeData)
            toast.success('Employee Added successfully', {
                description: 'The new employee record was saved',
                duration: 4000,
                classNames: {
                    toast: 'bg-var(--color-primary)'
                }
            })
            navigate('/employees')
        } catch (error) {
            toast.error('Failed to add employee', {
                description: 'We couldn\'t save the employee'
            })
            console.log(error)
        }
    }

    return (
        <div>
            <div className='mb-6 flex flex-col gap-1'>
                <p className='text-xs font-bold uppercase tracking-widest text-primary'>Employee Form</p>
                <h1 className='text-2xl font-bold text-ink sm:text-3xl lg:text-[38px]'>Add New Employee</h1>
                <p className='text-sm text-muted sm:text-base'>Enter employee information to create their record</p>
            </div>

            <form onSubmit={handleSubmit} className='rounded-xl border border-border bg-white p-4 sm:p-6.25'>
                <div className='border-b border-border pb-6'>
                    <div className='mb-5 border-b border-border pb-4'>
                        <h3 className='text-lg font-bold text-ink sm:text-[22px]'>Employee Information</h3>
                        <p className='text-sm text-muted'>All fields are required.</p>
                    </div>

                    <div className='grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5'>
                        <div className='flex flex-col gap-2'>
                            <label htmlFor="first-name" className='text-sm font-semibold text-ink sm:text-base'>First Name</label>
                            <input
                                type="text"
                                id='first-name'
                                name="first_name"
                                placeholder='Employees First Name'
                                className='w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary sm:text-base'
                                required
                            />
                        </div>

                        <div className='flex flex-col gap-2'>
                            <label htmlFor="last-name" className='text-sm font-semibold text-ink sm:text-base'>Last Name</label>
                            <input
                                type="text"
                                id='last-name'
                                name="last_name"
                                placeholder='Employees Last Name'
                                className='w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary sm:text-base'
                                required
                            />
                        </div>

                        <div className='flex flex-col gap-2'>
                            <label htmlFor="email-address" className='text-sm font-semibold text-ink sm:text-base'>Email</label>
                            <input
                                type="email"
                                id='email-address'
                                name="email_address"
                                placeholder='Employees email address'
                                className='w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary sm:text-base'
                                required
                            />
                        </div>

                        <div className='flex flex-col gap-2'>
                            <label htmlFor="phone-no" className='text-sm font-semibold text-ink sm:text-base'>Phone</label>
                            <input
                                type="tel"
                                id='phone-no'
                                name="phone_number"
                                placeholder='Employees phone number'
                                className='w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary sm:text-base'
                                required
                            />
                        </div>

                        <div className='flex flex-col gap-2'>
                            <label htmlFor="department" className='text-sm font-semibold text-ink sm:text-base'>Department</label>
                            <input
                                type="text"
                                id='department'
                                name="department_name"
                                placeholder='Employees department'
                                className='w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary sm:text-base'
                                required
                            />
                        </div>

                        <div className='flex flex-col gap-2'>
                            <label htmlFor="position" className='text-sm font-semibold text-ink sm:text-base'>Position</label>
                            <input
                                type="text"
                                id='position'
                                name="position"
                                placeholder='Employees position'
                                className='w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary sm:text-base'
                                required
                            />
                        </div>

                        <div className='flex flex-col gap-2'>
                            <label htmlFor="employment-date" className='text-sm font-semibold text-ink sm:text-base'>Employment Date</label>
                            <input
                                type="date"
                                name="employee_date"
                                id='employment-date'
                                className='w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary sm:text-base'
                                required
                            />
                        </div>

                        <div className='flex flex-col gap-2'>
                            <label htmlFor="status" className='text-sm font-semibold text-ink sm:text-base'>Status</label>
                            <select
                                name="status"
                                id="status"
                                className='w-full cursor-pointer rounded-md border border-border bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary sm:text-base'
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className='mt-5 flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-end'>
                    <button
                        type="button"
                        onClick={() => navigate('/employees')}
                        className='w-full cursor-pointer rounded-sm border border-border px-6.5 py-3 text-center font-semibold text-ink transition-all hover:bg-accent-soft sm:w-auto'
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className='w-full cursor-pointer rounded-sm bg-accent px-6.5 py-3 font-semibold text-ink transition-all hover:bg-accent-hover sm:w-auto'
                    >
                        Save Employee
                    </button>
                </div>
            </form>
        </div>
    )
}

export default EmployeesForm
