import React from 'react';

export default function ManagerDashboard() {
  return (
    <div style={styles.container}>
      <div style={styles.navbar}>
        <div style={styles.logo}>DASHBOARD</div>
        <div style={styles.navLinks}>
          <span>Employees</span>
          <span>Attendance</span>
          <span>Leave</span>
          <span>Payroll</span>
        </div>
        <div style={styles.icons}>
          <span>🔔</span>
          <span>👤</span>
        </div>
      </div>

      <div style={styles.grid}>
        <div style={styles.box}>5<br />New Joiners</div>
        <div style={styles.box}>2<br />Upcoming Exits</div>
        <div style={styles.box}>3<br />Pending Leave Requests</div>
        <div style={styles.box}>4<br />Document Expiring</div>
        <div style={{ ...styles.box, gridRow: 'span 2' }}>
          <h3>Leave Requests</h3>
          <p>John Doe - 2 days</p>
          <p>Jane Smith - 1 day</p>
        </div>
        <div style={{ ...styles.box, gridRow: 'span 2' }}>
          <h3>New Employees</h3>
          <p>Mark - Developer</p>
          <p>Emily - HR</p>
        </div>
        <div style={{ ...styles.box, gridRow: 'span 2' }}>
          <h3>Training Status</h3>
          <div style={styles.bar}></div>
          <p>Java Training - Ongoing</p>
        </div>
        <div style={{ ...styles.box, gridRow: 'span 2' }}>
          <h3>Alerts</h3>
          <p>Fire drill at 3PM</p>
          <p>Server Maintenance</p>
        </div>
        <div style={{ ...styles.box, gridRow: 'span 4', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h3>Quick Actions</h3>
          <button style={styles.button}>Add Employee</button>
          <button style={styles.button}>Approve Leave</button>
          <button style={styles.button}>Upload Document</button>
          <button style={styles.button}>Assign Training</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: 'Arial',
    backgroundColor: '#f4f4f4',
    padding: '10px',
    animation: 'fadeIn 2s ease-in'
  },
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#6200ea',
    padding: '10px 20px',
    color: 'white',
    borderRadius: '10px'
  },
  logo: {
    fontWeight: 'bold',
    fontSize: '20px'
  },
  navLinks: {
    display: 'flex',
    gap: '20px',
    fontSize: '16px'
  },
  icons: {
    display: 'flex',
    gap: '10px',
    fontSize: '20px'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gridAutoRows: '150px',
    gap: '10px',
    marginTop: '20px'
  },
  box: {
    backgroundColor: 'white',
    borderRadius: '10px',
    padding: '15px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    fontSize: '16px',
    color: '#333'
  },
  button: {
    padding: '10px',
    margin: '5px 0',
    backgroundColor: '#03dac5',
    border: 'none',
    borderRadius: '5px',
    color: '#000',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: '0.3s ease'
  },
  bar: {
    height: '20px',
    width: '80%',
    backgroundColor: '#6200ea',
    margin: '10px auto',
    borderRadius: '5px'
  }
};
