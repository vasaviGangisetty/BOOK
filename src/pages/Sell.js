import React, { useState, useEffect } from 'react';
import './Sell.css';

const Sell = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    condition: '',
    price: '',
    pages: '',
    publisher: '',
    isbn: '',
    image: null,
  });

  const [preview, setPreview] = useState(null);
  const [error, setError] = useState('');
  const [particles, setParticles] = useState([]);

  // Generate floating particles
  useEffect(() => {
    const particleArray = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      x: Math.random(),
      y: Math.random(),
    }));
    setParticles(particleArray);
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === 'image') {
      const file = files[0];
      if (!file) return;

      const validTypes = ['image/png', 'image/jpeg', 'image/jpg'];
      const maxSize = 5 * 1024 * 1024; // 5MB

      if (!validTypes.includes(file.type)) {
        setError('Only PNG, JPG, JPEG files are allowed.');
        setPreview(null);
        setFormData({ ...formData, image: null });
        return;
      }

      if (file.size > maxSize) {
        setError('File size must be under 5MB.');
        setPreview(null);
        setFormData({ ...formData, image: null });
        return;
      }

      setFormData({ ...formData, image: file });
      setPreview(URL.createObjectURL(file));
      setError('');
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.image) {
      setError('Please upload a book image before submitting.');
      return;
    }

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      const res = await fetch('http://localhost:5000/sell', {
        method: 'POST',
        body: data,
      });

      const result = await res.json();

      if (result.success) {
        alert('Book listed successfully!');
        setFormData({
          title: '',
          description: '',
          category: '',
          condition: '',
          price: '',
          pages: '',
          publisher: '',
          isbn: '',
          image: null,
        });
        setPreview(null);
        setError('');
      } else {
        alert('Failed to list book: ' + result.message);
      }
    } catch (err) {
      console.error('Error listing book:', err);
      alert('Error connecting to server');
    }
  };

  return (
    <div className="sell-page">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{ '--x': p.x, '--y': p.y }}
        />
      ))}

      <div className="sell-container fade-in">
        <h2 className="form-title">📚 List Your Book</h2>
        <form className="sell-form" onSubmit={handleSubmit}>

          <div className="form-section">
            <h3>Book Details</h3>
            <input
              type="text"
              name="title"
              placeholder="Enter book title"
              value={formData.title}
              onChange={handleChange}
              required
            />
            <textarea
              name="description"
              placeholder="Describe the book condition, highlights, and why you're selling it..."
              value={formData.description}
              onChange={handleChange}
              required
            />
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select category</option>
              <option value="Fiction">Fiction</option>
              <option value="Non-fiction">Non-fiction</option>
              <option value="Academic">Academic</option>
              <option value="Children">Children</option>
            </select>
            <select
              name="condition"
              value={formData.condition}
              onChange={handleChange}
              required
            >
              <option value="">Select condition</option>
              <option value="New">New</option>
              <option value="Like New">Like New</option>
              <option value="Used">Used</option>
              <option value="Worn">Worn</option>
            </select>
          </div>

          <div className="form-section">
            <h3>Listing Info</h3>
            <input
              type="number"
              name="price"
              placeholder="Enter price in rupees"
              value={formData.price}
              onChange={handleChange}
              required
            />
            <input
              type="number"
              name="pages"
              placeholder="Total pages"
              value={formData.pages}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="publisher"
              placeholder="Publisher name"
              value={formData.publisher}
              onChange={handleChange}
            />
            <input
              type="text"
              name="isbn"
              placeholder="ISBN number"
              value={formData.isbn}
              onChange={handleChange}
            />
          </div>

          <div className="form-section image-upload">
            <h3>Upload Book Image</h3>
            {preview ? (
              <div className="preview-box">
                <img src={preview} alt="Book Preview" />
              </div>
            ) : (
              <label htmlFor="image" className="upload-box">
                <div className="upload-icon">📷</div>
                <p>Choose file or drag and drop</p>
                <small>PNG, JPG, JPEG up to 5MB</small>
                <input
                  type="file"
                  name="image"
                  id="image"
                  accept="image/png, image/jpeg, image/jpg"
                  onChange={handleChange}
                />
              </label>
            )}
            {error && <p className="error-text">{error}</p>}
          </div>

          <button type="submit" className="submit-btn">List Your Book</button>
        </form>
      </div>
    </div>
  );
};

export default Sell;
