import axios from 'axios';
import { api } from './api';
import type { Employee, EmployeeFormData } from '../types/employee';


export const getEmployees = async (): Promise<Employee[]> => {
    try {
        const { data } = await api.get('/employees')
        return Array.isArray(data) ? data : []
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.log('Status:', error.response?.status)
            console.log('Response:', error.response?.data)
            console.log('URL:', error.config?.url)
        }
        throw error
    }
}

export const getEmployee = async (id: string) : Promise<Employee> => {
    try{
        const { data} = await api.get(`/employees/${id}`);
        return data;
    } catch (error){
        if (axios.isAxiosError(error)) {
            console.log('Status:', error.response?.status)
            console.log('Response:', error.response?.data)
            console.log('URL:', error.config?.url)
        }
        throw error
    }
}

export const createEmployee = async (employeeData: EmployeeFormData) : Promise<Employee> => {
    const employees = await getEmployees()
    const newId = `EMP-${String(employees.length + 1).padStart(4, '0')}`
    const newEmployee = {
        ...employeeData,
        id: newId
    }
    const { data } = await api.post('/employees', newEmployee)
    return data
}

export const updateEmployee = async (id: string, employeeData: EmployeeFormData) : Promise<Employee> => {
    const { data } = await api.put(`/employees/${id}`, employeeData);
    return data;
}

export const deleteEmployee = async (id: string) : Promise<void> => {
    await api.delete(`/employees/${id}`);
}
