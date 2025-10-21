import React, { useEffect, useState } from 'react';
import axios from 'axios';

function CarTable() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCar, setSelectedCar] = useState(null);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/cars/')
      .then(response => {
        setCars(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Erreur lors du chargement des voitures:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div style={{ color: '#e0e0e0', textAlign: 'center', padding: '10px' }}>Chargement des voitures...</div>;
  }

  // Fonction pour convertir le nom de la voiture en nom de fichier image
  const getCarImageName = (carName) => {
    return carName.replace(/\s+/g, '');
  };

  const handleCarClick = (car) => {
    setSelectedCar(car);
  };

  return (
    <div className="car-table-container">
      <h2>Table des Voitures</h2>
      <table className="car-table">
        <thead>
          <tr>
            <th>Nom</th>
            <th>MPG</th>
            <th>Cylindres</th>
            <th>HP</th>
          </tr>
        </thead>
        <tbody>
          {cars.map((car, index) => (
            <tr key={index}>
              <td 
                style={{ 
                  color: '#DC143C', 
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  fontWeight: 'bold'
                }}
                onClick={() => handleCarClick(car)}
              >
                {car.marque}
              </td>
              <td>{car.mpg}</td>
              <td>{car.cyl}</td>
              <td>{car.hp}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {selectedCar && (
        <div style={{
          marginTop: '30px',
          padding: '20px',
          backgroundColor: '#0a0a0a',
          borderRadius: '10px',
          border: '2px solid #DC143C',
          textAlign: 'center'
        }}>
          <h3 style={{ color: '#DC143C', marginBottom: '15px' }}>
            {selectedCar.marque}
          </h3>
          <img 
            src={`/${getCarImageName(selectedCar.marque)}.png.png`}
            alt={selectedCar.marque}
            style={{
              maxWidth: '400px',
              width: '100%',
              height: 'auto',
              borderRadius: '10px',
              border: '3px solid #DC143C',
              boxShadow: '0 0 20px rgba(220, 20, 60, 0.5)'
            }}
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'block';
            }}
          />
          <div style={{ 
            display: 'none', 
            color: '#DC143C', 
            marginTop: '10px' 
          }}>
            Image non disponible pour {selectedCar.marque}
          </div>
          <div style={{
            marginTop: '15px',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '15px',
            textAlign: 'left',
            maxWidth: '400px',
            margin: '15px auto 0'
          }}>
            <div>
              <strong style={{ color: '#DC143C' }}>MPG:</strong>
              <span style={{ color: '#e0e0e0', marginLeft: '10px' }}>{selectedCar.mpg}</span>
            </div>
            <div>
              <strong style={{ color: '#DC143C' }}>Cylindres:</strong>
              <span style={{ color: '#e0e0e0', marginLeft: '10px' }}>{selectedCar.cyl}</span>
            </div>
            <div>
              <strong style={{ color: '#DC143C' }}>Puissance:</strong>
              <span style={{ color: '#e0e0e0', marginLeft: '10px' }}>{selectedCar.hp} HP</span>
            </div>
          </div>
          <button
            onClick={() => setSelectedCar(null)}
            style={{
              marginTop: '20px',
              padding: '10px 20px',
              backgroundColor: '#DC143C',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold',
              transition: 'background-color 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#8B0000'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#DC143C'}
          >
            Fermer
          </button>
        </div>
      )}
    </div>
  );
}

export default CarTable;
