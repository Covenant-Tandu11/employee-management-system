import { useEmployees } from "../hooks/useEmployees";
import { Link } from "react-router-dom";
import SkeletonRow from "./SkeletonRow";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'

const RecentlyAddedEmployees = () => {
    const { employees, loading } = useEmployees()
    const recentEmployees = employees.slice(-7).reverse();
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
    return (
        <section className="border border-border rounded-md overflow-hidden">
            <div className="flex justify-between items-center bg-white p-5">
                <div className="">
                    <h2 className="text-ink text-[22px] font-bold">Recently Added Employees</h2>
                    <p className="text-muted text-sm">A quick overview of your newest employees.</p>
                </div>
                <Link to="/employees" className="border border-border rounded-sm py-2.25 px-2.75">
                    View All Employees <FontAwesomeIcon icon={faArrowRight}/>
                </Link>
            </div>
            <div className="overflow-x-auto">
                    <table className="w-full text-center">
                        <thead className="bg-bg">
                            <tr className="border-b border-border">
                                <th className="py-3">Full Name</th>
                                <th className="py-3">Department</th>
                                <th className="py-3">Position</th>
                                <th className="py-3">Status</th>
                                <th className="py-3">Employment Date</th>
                            </tr>
                        </thead>

                        <tbody className="bg-white">
                            {recentEmployees.map((employee) => (
                                <tr
                                    key={employee.id}
                                    className="border-b border-border"
                                >
                                <td className="py-3">
                                    {employee.firstName} {employee.lastName}
                                </td>

                                <td className="py-3">
                                    {employee.department}
                                </td>

                                <td className="py-3">
                                    {employee.position}
                                </td>

                                <td className="py-3">
                                    <span className={`
                                            px-2.25 py-0.5 rounded-full
                                            ${employee.status === 'active'
                                                ? 'bg-primary text-white'
                                                : 'bg-muted text-white'}
                                        `}>
                                            {employee.status}
                                        </span>
                                </td>
                                <td className="py-3">
                                    {employee.employmentDate}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    )
}
export default RecentlyAddedEmployees
