import { Route, Routes } from 'react-router';
import { Toaster } from 'sonner'
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import DashboardLayout from './layouts/DashboardLayout';
import EmployeesForm from './pages/EmployeesForm';
import EmployeeDetails from './components/EmployeeDetails';
import EditForm from './components/EditForm'

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        richColors
        toastOptions={{
            duration: 3500,
            classNames: {
                toast: '!rounded-xl !border !border-border !bg-white !shadow-lg',
                title: '!text-ink !font-semibold !text-sm',
                description: '!text-muted !text-xs',
            },
        }}
      />
      <Routes>
        <Route element={<DashboardLayout/>}>
          <Route path='/' element={<Dashboard/>}/>
          <Route path='/employees' element={<Employees/>}/>
          <Route path='/addEmployees' element={<EmployeesForm/>}/>
          <Route path='/employees/:id' element={<EmployeeDetails/>}/>
          <Route path="/employees/:id/edit" element={<EditForm />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;