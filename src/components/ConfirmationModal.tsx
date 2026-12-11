
import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash, faXmark } from '@fortawesome/free-solid-svg-icons'
import { useEmployees } from '../hooks/useEmployees'
import { toast } from 'sonner'

interface ConfirmationModalProps {
    id: string
    onClose: () => void
}

const ConfirmationModal = ({ id, onClose }: ConfirmationModalProps) => {
    const { employees, deleteEmployees } = useEmployees()

    const [isDeleting, setIsDeleting] = useState(false)    
    const employee = employees.find(
        (employee) => employee.id === id
    )

    const handleDelete = async () => {
        if (!id) return

        setIsDeleting(true)

        try {
            await deleteEmployees(id)

            toast.success('Employee Deleted Successfully', {
                description: 'The employee record has been removed.'
            })

            onClose()
        } catch (error) {
            toast.error('Failed to delete employee', {
                description: "We couldn't delete this employee."
            })

            console.error(error)
        } finally {
            setIsDeleting(false)
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.3)] p-4">
            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg">

                <div className='flex justify-between items-center'>
                    <FontAwesomeIcon
                        className='bg-danger-soft text-danger p-2 rounded-sm'
                        icon={faTrash}
                    />

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                    >
                        <FontAwesomeIcon icon={faXmark} />
                    </button>
                </div>

                <h3 className="mt-5 text-xl font-bold text-ink">
                    Delete This Employee
                </h3>

                <p className="mt-2 text-muted text-sm">
                    {employee
                        ? `${employee.firstName} ${employee.lastName}`
                        : 'This employee'
                    } would be removed from the list of employees.
                    This action can't be undone.
                </p>

                <hr className="my-5 border-border" />

                <div className="flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-sm border border-border px-5 py-3 font-semibold text-ink"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={handleDelete}
                        disabled={isDeleting || !employee}
                        className="rounded-sm bg-danger px-5 py-3 font-semibold text-white disabled:opacity-50"
                    >
                        {isDeleting ? 'Deleting...' : 'Delete'}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ConfirmationModal
