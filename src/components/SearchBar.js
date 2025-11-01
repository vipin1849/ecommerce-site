// src/components/SearchBar.js
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';
import './SearchBar.css';

const SearchBar = ({ products }) => {
  const [query, setQuery] = useState('');
  const [filtered, setFiltered] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();
  const wrapperRef = useRef(null);

  // Filter products as user types
  useEffect(() => {
    if (query.trim() === '') {
      setFiltered([]);
      return;
    }
    const result = products.filter((p) =>
      p.title.toLowerCase().includes(query.toLowerCase())
    );
    setFiltered(result);
  }, [query, products]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle Enter key
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && filtered.length > 0) {
      navigate(`/product/${filtered[0].id}`);
      setQuery('');
      setShowDropdown(false);
    }
  };

  return (
    <div className="search-bar-wrapper" ref={wrapperRef}>
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setShowDropdown(true);
        }}
        onFocus={() => setShowDropdown(true)}
        onKeyDown={handleKeyDown}
        className="search-input"
      />
      <FaSearch className="search-icon" />

      {showDropdown && filtered.length > 0 && (
        <ul className="search-dropdown">
          {filtered.map((product) => (
            <li
              key={product.id}
              onClick={() => {
                navigate(`/product/${product.id}`);
                setQuery('');
                setShowDropdown(false);
              }}
            >
              {product.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;
