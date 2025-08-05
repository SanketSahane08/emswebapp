import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminPermissions() {
  const navigate = useNavigate();

  const permissionsList = [
    { label: 'Login as Manager', path: '/Manager' },
    { label: 'Login as Employee', path: '/Employee' },
    { label: 'View All Employees', path: '/addemployee' },
    { label: 'Manage Employees', path: '/manage-employees' },
    { label: 'Announcements', path: '/announcements' },
    { label: 'Financial Access', path: '/finance' },
  ];

  const [permissions, setPermissions] = useState(
    permissionsList.reduce((acc, perm) => ({ ...acc, [perm.label]: false }), {})
  );

  const togglePermission = (label) => {
    setPermissions((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  const handleGo = (label, path) => {
    if (permissions[label]) {
      navigate(path);
    } else {
      alert(`🚫 Permission denied for: ${label}`);
    }
  };

  const handleSubmit = () => {
    const selected = Object.keys(permissions).filter((key) => permissions[key]);
    alert(`✅ Selected Permissions:\n${selected.join('\n')}`);
  };

  const styles = {
    container: {
      padding: '40px',
      maxWidth: '700px',
      margin: '40px auto',
      background: '#fff',
      borderRadius: '16px',
      boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
      fontFamily: 'Segoe UI, sans-serif',
    },
    header: {
      fontSize: '26px',
      marginBottom: '30px',
      textAlign: 'center',
      color: '#333',
    },
    row: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '12px 0',
      borderBottom: '1px solid #eee',
    },
    permissionText: {
      fontSize: '16px',
      color: '#333',
      flex: '1',
    },
    button: (active) => ({
      padding: '8px 16px',
      background: active ? '#556ee6' : '#e0e0e0',
      color: active ? '#fff' : '#444',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: '0.3s ease',
      marginRight: '10px',
    }),
    goButton: (active) => ({
      padding: '8px 16px',
      background: active ? '#ff9f43' : '#ccc',
      color: active ? '#fff' : '#666',
      border: 'none',
      borderRadius: '8px',
      cursor: active ? 'pointer' : 'not-allowed',
      fontSize: '14px',
      transition: '0.3s ease',
    }),
    submitButton: {
      marginTop: '30px',
      padding: '12px 20px',
      width: '100%',
      background: '#28c76f',
      color: '#fff',
      fontSize: '16px',
      border: 'none',
      borderRadius: '10px',
      cursor: 'pointer',
      transition: '0.3s ease',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>🛡 Admin Permission Form</div>

      {permissionsList.map(({ label, path }, index) => (
        <div key={index} style={styles.row}>
          <span style={styles.permissionText}>{label}</span>
          <button
            style={styles.button(permissions[label])}
            onClick={() => togglePermission(label)}
          >
            {permissions[label] ? '✅ Allowed' : '❌ Denied'}
          </button>
          <button
            style={styles.goButton(permissions[label])}
            onClick={() => handleGo(label, path)}
            disabled={!permissions[label]}
          >
            Go →
          </button>
        </div>
      ))}

      <button style={styles.submitButton} onClick={handleSubmit}>
        Save Permissions
      </button>
    </div>
  );
}
