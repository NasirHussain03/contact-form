// src/App.js

import React from 'react';
// CHANGE THIS LINE: point to the new .jsx file
import ContactForm from './components/ContactForm.jsx'; 
import './App.css'; 

function App() {
  return (
    <div className="App">
      <ContactForm />
    </div>
  );
}

export default App;