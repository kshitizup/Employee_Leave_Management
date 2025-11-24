import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home: React.FC = () => {
  return (
    <div className="home-wrapper">
      <div className="home-container">
        <h1>Welcome to the Employee Leave System</h1>
        <h2>by Kshitiz Upadhyay</h2>
        <p>Please login or sign up to continue</p>
        <br />
        <div className="home-buttons">
          <Link to="/login" className="home-button">Login</Link>
          <Link to="/signup" className="home-button">Sign Up</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;

