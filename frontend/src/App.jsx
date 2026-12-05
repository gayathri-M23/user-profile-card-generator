import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    imageUrl: ''
  });

  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/generate-card', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate profile card.');
      }

      setProfile(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <header>
        <h1>User Profile Card Generator</h1>
        <p>Input your details below to instantly generate and preview your formatted profile card.</p>
      </header>

      <div className="content-grid">
        {/* Input Form */}
        <form onSubmit={handleSubmit} className="card-form">
          <h2>Create Profile</h2>
          
          {error && <div className="error-msg">{error}</div>}

          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              placeholder="e.g. Alex Morgan"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Bio / Description:</label>
            <textarea
              name="bio"
              placeholder="Write a short bio about yourself..."
              value={formData.bio}
              onChange={handleChange}
              rows="3"
              required
            />
          </div>

          <div className="form-group">
            <label>Image URL:</label>
            <input
              type="url"
              name="imageUrl"
              placeholder="https://example.com/photo.jpg"
              value={formData.imageUrl}
              onChange={handleChange}
            />
          </div>

          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? 'Processing...' : 'Generate Card'}
          </button>
        </form>

        {/* Formatted Profile Card Preview */}
        <div className="preview-container">
          <h2>Live Preview</h2>
          {profile ? (
            <div className="profile-card">
              <div className="card-image-wrapper">
                <img 
                  src={profile.imageUrl} 
                  alt={profile.name} 
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/150'; }}
                />
              </div>
              <div className="card-body">
                <h3>{profile.name}</h3>
                <p className="card-bio">{profile.bio}</p>
                <span className="badge">Verified Profile</span>
              </div>
            </div>
          ) : (
            <div className="empty-preview">
              <p>Your generated profile card will appear here once you submit the form.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}