
import React from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useEmployees } from "../hooks/useEmployees"
import { type EmployeeFormData } from "../types/employee"
import { toast } from "sonner"

const EditForm = () => {
    const { id } = useParams()
    const navigate = useNavigate()

    const { employees, editEmployees, loading } = useEmployees()

    const employee = employees.find(
        (employee) => employee.id === id
    )

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()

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
            if (!id) return

            await editEmployees(id, employeeData)

            toast.success('Employee edited successfully', {
                duration: 4000,
                classNames: {
                    toast: 'bg-var(--color-primary)'
                }
            })

            navigate('/employees')

        } catch (error) {
            toast.error('Failed to edit employee')
            console.log(error)
        }
    }

    if (loading) {
        return <p>Loading employee information...</p>
    }

    if (!employee) {
        return <p>Employee not found.</p>
    }

    return (
        <main>
            <p className='text-primary text-xs tracking-widest uppercase font-bold'>Employee Record</p>
            <h1 className='text-[38px] font-bold text-ink'>Edit Employee</h1>
            <p className='text-muted'>Update information for {employee.firstName} {employee.lastName}</p>

            <form action="" onSubmit={handleSubmit} className='bg-white border border-border rounded-xl p-6.25'>
                <div className='border-b border-b-border'>
                    <div className='border-b-border border-b pb-5'>
                        <h3 className='text-ink text-[22px] font-bold '>Employee Information</h3>
                        <p className='text-muted text-sm'>All fields are required.</p>
                    </div>

                    <div className='flex items-center w-full gap-5 mb-3.5'>
                        <div className='flex flex-col gap-2 w-[50%]'>
                            <label htmlFor="first-name" className='font-semibold text-ink'>First Name</label>
                            <input type="text" id='first-name' name="first_name" defaultValue={employee.firstName} placeholder='Employees Full Name' className='bg-white outline-none border border-border rounded-md px-3.5 py-2.5' required/>
                        </div>

                        <div className='flex flex-col gap-2 w-[50%]'>
                            <label htmlFor="last-name" className='font-semibold text-ink'>Last Name</label>
                            <input type="text" id='last-name' name="last_name" defaultValue={employee.lastName} placeholder='Employees Last Name' className='bg-white outline-none border border-border rounded-md px-3.5 py-2.5' required/>
                        </div>
                    </div>

                    <div className='flex items-center w-full gap-5 mb-3.5'>
                        <div className='flex flex-col gap-2 w-[50%]'>
                            <label htmlFor="email-address" className='font-semibold text-ink'>Email</label>
                            <input type="email" id='email-address' name="email_address" defaultValue={employee.email} placeholder='Employees email address' className='bg-white outline-none border border-border rounded-md px-3.5 py-2.5' required/>
                        </div>

                        <div className='flex flex-col gap-2 w-[50%]'>
                            <label htmlFor="phone-no" className='font-semibold text-ink'>Phone</label>
                            <input type="text" id='phone-no' name="phone_number" defaultValue={employee.phoneNumber} placeholder='Employees phone number' className='bg-white outline-none border border-border rounded-md px-3.5 py-2.5' required/>
                        </div>
                    </div>

                    <div className='flex items-center w-full gap-5 mb-3.5'>
                        <div className='flex flex-col gap-2 w-[50%]'>
                            <label htmlFor="department" className='font-semibold text-ink'>Department</label>
                            <input type="text" id='department' name="department_name" defaultValue={employee.department} placeholder='Employees department' className='bg-white outline-none border border-border rounded-md px-3.5 py-2.5' required/>
                        </div>

                        <div className='flex flex-col gap-2 w-[50%]'>
                            <label htmlFor="position" className='font-semibold text-ink'>Position</label>
                            <input type="text" id='position' name="position" defaultValue={employee.position} placeholder='Employees position' className='bg-white outline-none border border-border rounded-md px-3.5 py-2.5' required/>
                        </div>
                    </div>

                    <div className='flex items-center w-full gap-5 mb-3.5'>
                        <div className='flex flex-col gap-2 w-[50%]'>
                            <label htmlFor="employment-date" className='font-semibold text-ink'>Employment Date</label>
                            <input type="date" name="employee_date" id='employment-date' defaultValue={employee.employmentDate?.slice(0, 10)} placeholder='Employees department' className='bg-white outline-none border border-border rounded-md px-3.5 py-2.5' required/>
                        </div>

                        <div className='flex flex-col gap-2 w-[50%]'>
                            <label htmlFor="status" className='font-semibold text-ink'>Status</label>
                            <select name="status" id="status" defaultValue={employee.status} className='bg-white outline-none border border-border rounded-md px-3.5 py-2.5 cursor-pointer'>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className='flex items-center justify-end gap-2.5'>
                    <button type="button" onClick={() => navigate('/employees')} className='border px-6.5 py-3 font-semibold text-ink transition-all delay-300 ease border-border rounded-sm cursor-pointer hover:bg-primary-soft'>Cancel</button>

                    <button className='px-6.5 py-3 font-semibold text-ink transition-all delay-300 ease bg-primary hover:bg-primary-soft rounded-sm cursor-pointer' type="submit">Save Changes</button>
                </div>
            </form>
        </main>
    )
}

export default EditForm
