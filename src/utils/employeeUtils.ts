import type { Employee } from '../types/employee'

export const getDepartments = (employees: Employee[]) => {
    return [...new Set(
        employees.map((employee) => employee.department)
    )]
}