import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import axios from 'axios'; // Import Axios for making HTTP requests
import 'bootstrap/dist/css/bootstrap.min.css'

// Set the base URL for Axios requests to your backend server
axios.defaults.baseURL = 'mongodb://localhost:27017/data'; // Replace with your backend server URL

ReactDOM.render(
  <React.StrictMode>
    
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
