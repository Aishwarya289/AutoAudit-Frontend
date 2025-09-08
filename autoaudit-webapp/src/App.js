import React, { useState } from 'react';
import LoginPage from './LoginPage';

const App = () => {
  const [userLoggedIn, setUserLoggedIn] = useState(false);

  // Handle user login
  const handleUserLogin = () => {
    setUserLoggedIn(true);
  };

  return (
    <div className="App">
      {!userLoggedIn ? (
        <LoginPage onLogin={handleUserLogin} />
      ) : (
        <h1>Welcome! You are logged in.</h1>  
      )}
    </div>
  );
};

export default App;
