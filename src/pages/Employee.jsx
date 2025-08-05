import React from 'react';
import { Link } from 'react-router-dom';

export default function EmployeeDashboard() {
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
            background-color: #3700b3;
            color: white;
            transform: scale(1.05);
          }

          a:hover {
            text-decoration: underline;
          }
        `}
      </style>

      <div style={styles.navbar}>
        <div style={styles.logo}>EMPLOYEE PANEL</div>
        <div style={styles.navLinks}>
          <Link to="/my-profile" style={styles.link}>My Profile</Link>
          <Link to="/attendance" style={styles.link}>Attendance</Link>
          <Link to="/apply-leave" style={styles.link}>Apply Leave</Link>
          <Link to="/documents" style={styles.link}>Documents</Link>
        </div>
        <div style={styles.icons}>
          <Link to="/notifications" style={styles.iconLink} title="Notifications">🔔</Link>
          <Link to="/profile" style={styles.iconLink} title="Profile">👤</Link>
        </div>
      </div>

      <div style={styles.grid}>
        <div style={styles.box} className="hoverBox">3<br />Leaves Left</div>
        <div style={styles.box} className="hoverBox">8<br />Days Present</div>
        <div style={styles.box} className="hoverBox">2<br />Late Marks</div>
        <div style={styles.box} className="hoverBox">1<br />Pending Doc Upload</div>

        <div style={{ ...styles.box, gridRow: 'span 2' }} className="hoverBox">
          <h3>Upcoming Holidays</h3>
          <p>15 Aug - Independence Day</p>
          <p>17 Aug - Raksha Bandhan</p>
        </div>

        <div style={{ ...styles.box, gridRow: 'span 2' }} className="hoverBox">
          <h3>Training Assigned</h3>
          <p>React Basics - Ongoing</p>
          <p>Deadline: 10 Aug</p>
        </div>

        <div style={{ ...styles.box, gridRow: 'span 2' }} className="hoverBox">
          <h3>My Leaves</h3>
          <p>2 Aug - Sick Leave</p>
          <p>28 Jul - Personal Leave</p>
        </div>

        <div style={{ ...styles.box, gridRow: 'span 2' }} className="hoverBox">
          <h3>Reminders</h3>
          <p>Submit KYC Docs</p>
          <p>Complete React Training</p>
        </div>

        <div style={{ ...styles.box, gridRow: 'span 4', display: 'flex', flexDirection: 'column', justifyContent: 'center' }} className="hoverBox">
          <h3>Quick Actions</h3>
          <Link to="/edit-profile" style={styles.button} className="hoverButton">✏️ Edit Profile</Link>
          <Link to="/mark-attendance" style={styles.button} className="hoverButton">🕒 Mark Attendance</Link>
          <Link to="/upload-docs" style={styles.button} className="hoverButton">📤 Upload Documents</Link>
          <Link to="/view-payroll" style={styles.button} className="hoverButton">💰 View Payroll</Link>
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
    animation: 'fadeIn 1.5s ease-in',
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
    backgroundColor: '#bb86fc',
    border: 'none',
    borderRadius: '8px',
    color: '#000',
    fontWeight: 'bold',
    textAlign: 'center',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
  },
};
