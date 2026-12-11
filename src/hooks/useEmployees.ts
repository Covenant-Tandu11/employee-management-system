import { useState, useEffect, useCallback } from 'react'
import * as api from '../services/employeeServices'
import type { Employee, EmployeeFormData } from '../types/employee'
import { getErrorMessage } from '../utils/getErrorMessage'


export function useEmployees() {
    const [employees, setEmployees] = useState<Employee[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const fetchEmployees = useCallback(async () => {
        setLoading(true)
        setError(null)
        try{
            setEmployees(await api.getEmployees())
        }catch(err){
            setError(getErrorMessage(err))
        }finally{
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        let isActive = true

        api.getEmployees()
            .then((result) => {
                if (isActive) {
                    setEmployees(result)
                    setError(null)
                }
            })
            .catch((err: unknown) => {
                if (isActive) setError(getErrorMessage(err))
            })
            .finally(() => {
                if (isActive) setLoading(false)
            })

        return () => {
            isActive = false
        }
    }, [])

    const addEmployees = async(employeeData: EmployeeFormData) => {
        const created = await api.createEmployee(employeeData)
        setEmployees(prev => [created, ...prev])
        return created;
    }

    const editEmployees = async (id: string, employeeData: EmployeeFormData) => {
        const updated = await api.updateEmployee(id, employeeData)
        setEmployees(prev => prev.map(e => (e.id == id ? updated : e)))
        return updated;
    }

    const deleteEmployees = async (id: string) => {
        const deleted = await api.deleteEmployee(id);
        setEmployees(prev => prev.filter(e => e.id !== id))
        return deleted;
    }

    return { employees, loading, error, refetch: fetchEmployees, addEmployees, editEmployees, deleteEmployees }

    
}