import { Link } from 'react-router-dom';

export default function Sidebar() {
  return (
    <div className="h-screen w-60 bg-gray-900 text-white p-5 space-y-6">
      <h2 className="text-2xl font-bold">Payroll Pro</h2>
      <nav className="flex flex-col space-y-4">
        <Link to="/" className="hover:bg-gray-700 p-2 rounded">Dashboard</Link>
        <Link to="/employees" className="hover:bg-gray-700 p-2 rounded">Employee Salaries</Link>
        <Link to="/expenses" className="hover:bg-gray-700 p-2 rounded">Expenses</Link>
        <Link to="/generate" className="hover:bg-gray-700 p-2 rounded">Generate Payslip</Link>
      </nav>
    </div>
  );
}
