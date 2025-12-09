import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Login from './components/Login';
import MallDirectory from './components/MallDirectory';
import './App.css'; // Import your CSS file

const App = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [selectedMall, setSelectedMall] = useState(null);
  const [malls, setMalls] = useState([]);

  useEffect(() => {
    // Fetch mall data when component mounts
    axios.get('http://localhost:3000/api/malls') // Update URL to match your backend API endpoint
      .then(response => {
        setMalls(response.data);
        console.log(response.data);
      })
      .catch(error => {
        console.error('Error fetching malls:', error);
      });
  }, []);

  const handleLogin = (username, password) => {
    const usernameRegex = /^[a-zA-Z]+$/;
    const passwordRegex = /^[0-9]+$/;

    if (usernameRegex.test(username) && passwordRegex.test(password)) {
      setLoggedIn(true);
    } else {
      alert('Invalid username or password');
    }
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setSelectedMall(null);
  };

  const handleMallSelect = (mall) => {
    setSelectedMall(mall);
  };

  const handleBack = () => {
    setSelectedMall(null);
  };

  return (
    <div className="container">
      {loggedIn ? (
        <div className="content">
          {selectedMall ? (
            <div>
              <MallDirectory mall={selectedMall} />
              <button className="backButton" onClick={handleBack}>Back</button>
            </div>
          ) : (
            <div className="mallSelection">
              <h1 className="pageTitle">Select a Mall</h1>
              <div className="mallList">
                {malls.map(mall => (
                  <div key={mall._id} className="mallItem">
                    <button
                      onClick={() => handleMallSelect(mall)}
                      className="mallButton"
                      style={{
                        fontSize: '1.5rem',
                        padding: '10px 20px',
                        backgroundColor: '#28a745',
                        color: '#fff',
                        border: 'none',
                        cursor: 'pointer',
                        borderRadius: '20px',
                        width: '300px',
                      }}
                      title={mall.name}
                    >
                      {mall.name}
                    </button>
                  </div>
                ))}
              </div>
              <button className="logoutButton" onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
      ) : (
        <Login handleLogin={handleLogin} />
      )}
    </div>
  );
};

export default App;
