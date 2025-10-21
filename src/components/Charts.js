import React, { useEffect, useState } from 'react';
import Plot from 'react-plotly.js';
import axios from 'axios';

function Charts() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/cars/')
      .then(response => {
        const cars = response.data;
        setData([{
          x: cars.map(car => car.hp),
          y: cars.map(car => car.mpg),
          mode: 'markers',
          type: 'scatter',
          marker: { 
            size: 12, 
            color: '#DC143C',
            line: {
              color: '#8B0000',
              width: 2
            }
          },
          text: cars.map(car => car.marque),
          hovertemplate: '<b>%{text}</b><br>HP: %{x}<br>MPG: %{y}<extra></extra>'
        }]);
        setLoading(false);
      })
      .catch(error => {
        console.error('Erreur:', error);
        setError('Impossible de charger les données du graphique.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div style={{ color: '#e0e0e0', textAlign: 'center', padding: '20px' }}>Chargement du graphique...</div>;
  }

  if (error) {
    return <div style={{ color: '#DC143C', textAlign: 'center', padding: '20px' }}>{error}</div>;
  }

  return (
    <div style={{ 
      margin: '20px 0', 
      backgroundColor: '#1a1a1a', 
      padding: '20px', 
      borderRadius: '10px',
      border: '2px solid #333'
    }}>
      <h2 style={{ color: '#DC143C', marginBottom: '20px' }}>Graphique HP vs MPG</h2>
      <Plot
        data={data}
        layout={{ 
          width: window.innerWidth > 768 ? 1100 : 350,
          height: 500,
          paper_bgcolor: '#1a1a1a',
          plot_bgcolor: '#111',
          font: { color: '#e0e0e0', size: 12 },
          xaxis: { 
            title: 'Puissance (HP)', 
            gridcolor: '#333',
            color: '#e0e0e0'
          },
          yaxis: { 
            title: 'Consommation (MPG)', 
            gridcolor: '#333',
            color: '#e0e0e0'
          },
          hovermode: 'closest',
          margin: { l: 50, r: 50, t: 20, b: 50 }
        }}
        config={{ responsive: true }}
      />
    </div>
  );
}

export default Charts;
