import React from 'react';
import { Link } from 'react-router-dom';

export default function ManagerDashboard() {
  return (
    <div style={styles.container}>
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .hoverBox:hover {
            transform: scale(1.03);
            box-shadow: 0 8px 15px rgba(0, 0, 0, 0.2);
          }

          .hoverButton:hover {
            background-color: #018786;
            transform: scale(1.05);
            color: white;
          }

          a:hover {
            text-decoration: underline;
          }
        `}
      </style>

      <div style={styles.navbar}>
        <div style={styles.logo}>DASHBOARD</div>
        <div style={styles.navLinks}>
          <Link to="/employees" style={styles.link}>Employees</Link>
          <Link to="/attendance" style={styles.link}>Attendance</Link>
          <Link to="/leave" style={styles.link}>Leave</Link>
          <Link to="/payroll" style={styles.link}>Payroll</Link>
        </div>
        <div style={styles.icons}>
  <Link to="/notifications" style={styles.iconLink} title="Notifications">🔔</Link>
  <Link to="/profile" style={styles.iconLink} title="Profile">👤</Link>
</div>

      </div>

      <div style={styles.grid}>
        <div style={{ ...styles.box }} className="hoverBox">5<br />New Joiners</div>
        <div style={{ ...styles.box }} className="hoverBox">2<br />Upcoming Exits</div>
        <div style={{ ...styles.box }} className="hoverBox">3<br />Pending Leave Requests</div>
        <div style={{ ...styles.box }} className="hoverBox">4<br />Document Expiring</div>

        <div style={{ ...styles.box, gridRow: 'span 2' }} className="hoverBox">
          <h3>Leave Requests</h3>
          <p>John Doe - 2 days</p>
          <p>Jane Smith - 1 day</p>
        </div>

        <div style={{ ...styles.box, gridRow: 'span 2' }} className="hoverBox">
          <h3>New Employees</h3>
          <p>Mark - Developer</p>
          <p>Emily - HR</p>
        </div>

        <div style={{ ...styles.box, gridRow: 'span 2' }} className="hoverBox">
          <h3>Training Status</h3>
          <div style={styles.bar}></div>
          <p>Java Training - Ongoing</p>
        </div>

        <div style={{ ...styles.box, gridRow: 'span 2' }} className="hoverBox">
          <h3>Alerts</h3>
          <p>Fire drill at 3PM</p>
          <p>Server Maintenance</p>
        </div>

        <div style={{ ...styles.box, gridRow: 'span 4', display: 'flex', flexDirection: 'column', justifyContent: 'center' }} className="hoverBox">
          <h3>Quick Actions</h3>
          <Link to="/add-employee" style={styles.button} className="hoverButton">➕ Add Employee</Link>
          <Link to="/approve-leave" style={styles.button} className="hoverButton">✔️ Approve Leave</Link>
          <Link to="/upload-document" style={styles.button} className="hoverButton">📄 Upload Document</Link>
          <Link to="/assign-training" style={styles.button} className="hoverButton">🎓 Assign Training</Link>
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
    animation: 'fadeIn 1.5s ease-in'
  },
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#6200ea',
    padding: '12px 24px',
    color: 'white',
    borderRadius: '12px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
  },
  logo: {
    fontWeight: 'bold',
    fontSize: '24px',
    letterSpacing: '1px'
  },
  navLinks: {
    display: 'flex',
    gap: '24px',
    fontSize: '16px'
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
  },
  icons: {
    display: 'flex',
    gap: '12px',
    fontSize: '22px',
    cursor: 'pointer'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gridAutoRows: '150px',
    gap: '12px',
    marginTop: '24px'
  },
  box: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '16px',
    boxShadow: '0 6px 10px rgba(0,0,0,0.1)',
    fontSize: '16px',
    color: '#333',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer'
  },
  button: {
    padding: '12px',
    margin: '8px 0',
    backgroundColor: '#03dac5',
    border: 'none',
    borderRadius: '8px',
    color: '#000',
    fontWeight: 'bold',
    textAlign: 'center',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
  },

 


  bar: {
    height: '20px',
    width: '80%',
    backgroundColor: '#6200ea',
    margin: '10px auto',
    borderRadius: '5px'
  }
};
