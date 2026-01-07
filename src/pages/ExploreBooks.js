import React, { useState } from 'react';
import './ExploreBooks.css';

const booksData = [
  {
    title: 'Atomic Habits',
    author: 'James Clear',
    genre: 'Business',
    price: 250,
    rating: 4.9,
    seller: 'BookLover23',
    image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=200&h=300&fit=crop'
  },
  {
    title: 'Clean Code',
    author: 'Robert Martin',
    genre: 'Technology',
    price: 350,
    rating: 4.8,
    seller: 'TechGuru',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=200&h=300&fit=crop'
  },
  {
    title: 'Dune',
    author: 'Frank Herbert',
    genre: 'Fiction',
    price: 450,
    rating: 4.7,
    seller: 'SciFiFan',
    image: 'https://images.unsplash.com/photo-1551029506-0807df4e2031?w=200&h=300&fit=crop'
  },
  {
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    genre: 'Fiction',
    price: 300,
    rating: 4.6,
    seller: 'MysticReader',
    image: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=200&h=300&fit=crop'
  },
  {
    title: 'Gone Girl',
    author: 'Gillian Flynn',
    genre: 'Mystery',
    price: 210,
    rating: 4.2,
    seller: 'MysteryFan',
    image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=200&h=300&fit=crop'
  },
  {
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    genre: 'Business',
    price: 300,
    rating: 4.8,
    seller: 'FinanceGuru',
    image: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=200&h=300&fit=crop'
  }
];

export default function ExploreBooks() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [sortOrder, setSortOrder] = useState('A-Z');

  const filteredBooks = booksData
    .filter(book =>
      (selectedGenre === 'All' || book.genre === selectedGenre) &&
      (book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
       book.author.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => {
      switch (sortOrder) {
        case 'A-Z':
          return a.title.localeCompare(b.title);
        case 'Z-A':
          return b.title.localeCompare(a.title);
        case 'PriceLow':
          return a.price - b.price;
        case 'PriceHigh':
          return b.price - a.price;
        case 'Rating':
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

  return (
    <div className="explore-wrapper">
      <h1 className="explore-title">📚 Books Category</h1>

      <div className="explore-controls">
        <input
          type="text"
          placeholder="Search any book..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <select
          value={selectedGenre}
          onChange={e => setSelectedGenre(e.target.value)}
          className="dropdown"
        >
          <option value="All">All</option>
          <option value="Fiction">Fiction</option>
          <option value="Technology">Non-fiction</option>
          <option value="Mystery">Academic</option>
          <option value="Business">Children</option>
        </select>

        <select
          value={sortOrder}
          onChange={e => setSortOrder(e.target.value)}
          className="dropdown"
        >
          <option value="A-Z">A-Z</option>
          <option value="Z-A">Z-A</option>
          <option value="PriceLow">Price: Low to High</option>
          <option value="PriceHigh">Price: High to Low</option>
          <option value="Rating">Highest Rated</option>
        </select>
      </div>

      <p className="book-count">All Books ({filteredBooks.length})</p>

      <div className="book-grid">
        {filteredBooks.map((book, index) => (
          <div key={index} className="book-card">
            <img
              src={book.image}
              alt={book.title}
              onError={e => (e.target.src = '/fallback.jpg')}
            />
            <h3>{book.title}</h3>
            <p>{book.author}</p>
            <p className="genre">{book.genre}</p>
            <p className="price">₹{book.price}</p>
            <p className="seller">Seller: {book.seller}</p>
            <p className="rating">⭐ {book.rating}</p>
            
          </div>
        ))}
      </div>
    </div>
  );
}
