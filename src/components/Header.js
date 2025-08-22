import React from 'react';

export default function Header() {
  return (
    <header style={{
      textAlign: 'center',
      fontSize: 24,
      padding: 20,
      background: 'linear-gradient(to right, #6a11cb, #2575fc)',
      color: 'white',
      fontWeight: 'bold',
    }}>
      Task Manager
    </header>
  );
}
