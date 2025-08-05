import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { motion } from 'framer-motion';

const payrollData = [
  { name: 'Jan', salary: 24000 },
  { name: 'Feb', salary: 22100 },
  { name: 'Mar', salary: 22900 },
  { name: 'Apr', salary: 20000 },
  { name: 'May', salary: 27800 },
  { name: 'Jun', salary: 18900 },
];

const expenseBreakdown = [
  { name: 'Salaries', value: 60000 },
  { name: 'Taxes', value: 15000 },
  { name: 'Bonuses', value: 10000 },
  { name: 'Insurance', value: 5000 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export default function FinancialDashboard() {
  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #1e1e2f, #2d2d44)',
      color: 'white',
      padding: '40px',
      fontFamily: 'Segoe UI, sans-serif',
    },
    title: {
      fontSize: '36px',
      fontWeight: 'bold',
      marginBottom: '30px',
      textAlign: 'center',
    },
    card: {
      background: '#2e2e3e',
      borderRadius: '20px',
      padding: '20px',
      boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3)',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    },
    cardHover: {
      transform: 'scale(1.03)',
      boxShadow: '0 12px 25px rgba(0, 0, 0, 0.5)',
    },
    button: {
      backgroundColor: '#4ade80',
      color: 'black',
      padding: '10px 20px',
      borderRadius: '10px',
      textDecoration: 'none',
      fontWeight: 'bold',
      display: 'inline-block',
      marginTop: '10px',
      transition: 'background-color 0.3s ease',
    },
    buttonHover: {
      backgroundColor: '#22c55e',
    },
    linkContainer: {
      marginTop: '20px',
      display: 'flex',
      justifyContent: 'center',
      gap: '20px',
    }
  };

  return (
    <div style={styles.container}>
      <motion.h1
        style={styles.title}
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Payroll & Financial Dashboard
      </motion.h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
        {/* Bar Chart */}
        <motion.div
          style={styles.card}
          whileHover={styles.cardHover}
        >
          <h2>Monthly Payroll Overview</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={payrollData}>
              <XAxis dataKey="name" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Bar dataKey="salary" fill="#4ade80" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pie Chart */}
        <motion.div
          style={styles.card}
          whileHover={styles.cardHover}
        >
          <h2>Expense Breakdown</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={expenseBreakdown}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              >
                {expenseBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div style={styles.linkContainer}>
        <Link to="/employees" style={styles.button} onMouseEnter={(e) => e.target.style.backgroundColor = styles.buttonHover.backgroundColor} onMouseLeave={(e) => e.target.style.backgroundColor = styles.button.backgroundColor}>
          View Employees
        </Link>
        <Link to="/generate-payslip" style={styles.button} onMouseEnter={(e) => e.target.style.backgroundColor = styles.buttonHover.backgroundColor} onMouseLeave={(e) => e.target.style.backgroundColor = styles.button.backgroundColor}>
          Generate Payslip
        </Link>
        <Link to="/expenses" style={styles.button} onMouseEnter={(e) => e.target.style.backgroundColor = styles.buttonHover.backgroundColor} onMouseLeave={(e) => e.target.style.backgroundColor = styles.button.backgroundColor}>
          View Expenses
        </Link>
      </div>
    </div>
  );
}
