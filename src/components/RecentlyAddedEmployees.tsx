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
            <section className="overflow-hidden rounded-md border border-border bg-white">
                <div className="p-5">
                    <div className="h-6 w-48 animate-pulse rounded bg-bg" />
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b border-border bg-bg text-xs uppercase text-muted">
                            <tr>
                                {['Full Name', 'Department', 'Position', 'Status', 'Employment Date'].map((heading) => (
                                    <th key={heading} className="whitespace-nowrap px-4 py-3 font-semibold">
                                        {heading}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {Array.from({ length: 7 }).map((_, index) => (
                                <SkeletonRow key={index} />
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        )
    }

    return (
        <section className="overflow-hidden rounded-md border border-border bg-white">
            {/* Header: Added sm:flex-row so justify-between works side-by-side */}
            <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div>
                    <h2 className="text-lg font-bold text-ink sm:text-[22px]">
                        Recently Added Employees
                    </h2>
                    <p className="text-sm text-muted">
                        A quick overview of your newest employees.
                    </p>
                </div>
                <Link 
                    to="/employees" 
                    className="inline-flex w-fit items-center gap-2 rounded-sm border border-border px-3 py-2 text-sm font-medium text-ink transition hover:bg-bg"
                >
                    View All Employees <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
                </Link>
            </div>

            {/* Table Wrapper: Allows smooth horizontal scrolling on narrow screens */}
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="border-b border-border bg-bg text-xs font-semibold uppercase tracking-wider text-muted">
                        <tr>
                            <th className="whitespace-nowrap px-4 py-3.5">Full Name</th>
                            <th className="whitespace-nowrap px-4 py-3.5">Department</th>
                            <th className="whitespace-nowrap px-4 py-3.5">Position</th>
                            <th className="whitespace-nowrap px-4 py-3.5">Status</th>
                            <th className="whitespace-nowrap px-4 py-3.5">Employment Date</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-border bg-white">
                        {recentEmployees.map((employee) => (
                            <tr
                                key={employee.id}
                                className="transition-colors hover:bg-bg/50"
                            >
                                <td className="whitespace-nowrap px-4 py-3.5 font-medium text-ink">
                                    {employee.firstName} {employee.lastName}
                                </td>

                                <td className="whitespace-nowrap px-4 py-3.5 text-muted">
                                    {employee.department}
                                </td>

                                <td className="whitespace-nowrap px-4 py-3.5 text-muted">
                                    {employee.position}
                                </td>

                                <td className="whitespace-nowrap px-4 py-3.5">
                                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                                        employee.status === 'active'
                                            ? 'bg-primary text-white'
                                            : 'bg-muted text-white'
                                    }`}>
                                        {employee.status}
                                    </span>
                                </td>

                                <td className="whitespace-nowrap px-4 py-3.5 text-muted">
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
