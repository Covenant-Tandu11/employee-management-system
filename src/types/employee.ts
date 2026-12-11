export type Employee = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    department: string;
    position: string;
    employmentDate: string;
    status: 'active' | 'inactive';
}

export type EmployeeFormData = Omit<Employee, 'id'> 