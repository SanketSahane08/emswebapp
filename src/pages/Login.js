import React, { useState } from 'react';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [animate, setAnimate] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === 'admin@gmail.com' && password === 'admin') {
      alert('🎉 Login Successful!');
    } else {
      alert('❌ Invalid Credentials');
    }
  };

  const styles = {
    body: {
      background: 'linear-gradient(135deg, #e6e8eeff, #f5f3f8ff)',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Segoe UI, sans-serif',
      animation: 'fadeIn 1s ease-out',
    },
    formContainer: {
      background: 'white',
      padding: '40px',
      borderRadius: '20px',
      boxShadow: '0 10px 30px rgba(127, 107, 187, 0.2)',
      width: '360px',
      transform: animate ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.5s ease-in-out',
      animation: 'popIn 1s ease forwards',
    },
    heading: {
      textAlign: 'center',
      marginBottom: '25px',
      color: '#333',
      fontSize: '28px',
      fontWeight: 'bold',
      animation: 'fadeIn 2s ease',
    },
    input: {
      width: '100%',
      padding: '12px',
      marginBottom: '20px',
      border: 'none',
      borderRadius: '10px',
      background: '#f3f3f3',
      fontSize: '16px',
      transition: '0.3s',
    },
    inputFocus: {
      background: '#e2e2e2',
    },
    button: {
      width: '100%',
      padding: '12px',
      background: 'linear-gradient(135deg, #e7e8ecff, #faf8fcff)',
      color: 'white',
      border: 'none',
      borderRadius: '10px',
      fontSize: '16px',
      cursor: 'pointer',
      transition: 'background 0.4s ease-in-out',
    },
    buttonHover: {
      background: 'linear-gradient(135deg, #f1f1f4ff, #6b46c1)',
    },
    footer: {
      marginTop: '20px',
      fontSize: '14px',
      color: '#666',
      textAlign: 'center',
    },
    highlight: {
      color: '#e4e0e7ff',
      fontWeight: 'bold',
      cursor: 'pointer',
    },
  };

  return (
    <div style={styles.body}>
      <form
        style={styles.formContainer}
        onSubmit={handleSubmit}
        onAnimationEnd={() => setAnimate(false)}
      >
        <div style={styles.heading}> BalIntra EMS</div>

        <input
          type="email"
          placeholder="Email"
          style={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          style={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          style={styles.button}
          onMouseOver={(e) => {
            e.target.style.background = styles.buttonHover.background;
          }}
          onMouseOut={(e) => {
            e.target.style.background = styles.button.background;
          }}
        >
          🚀 Login
        </button>

        <div style={styles.footer}>
          Don't have an account? <span style={styles.highlight}>Sign Up</span>
        </div>
      </form>
    </div>
  );
}

export default Login;
