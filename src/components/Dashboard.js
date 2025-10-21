import React from 'react';
import CarTable from './CarTable';
import Charts from './Charts';

function Dashboard() {
  return (
    <div style={{ padding: '20px', backgroundColor: '#222222', minHeight: '100vh' }}>
      <header style={{ 
        background: 'linear-gradient(135deg, #8B0000, #DC143C)',
        padding: '2rem',
        textAlign: 'center',
        borderRadius: '10px',
        marginBottom: '20px'
      }}>
        <h1 style={{ color: 'white', fontSize: '2.5rem', margin: 0 }}>
          Dashboard de Voitures de Paul
        </h1>
      </header>
      <CarTable />
      <Charts />
    </div>
  );
}

export default Dashboard;
