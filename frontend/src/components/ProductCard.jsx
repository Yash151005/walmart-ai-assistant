import React from 'react';

const ProductCard = ({ 
  name = "Product Name",
  price = 0,
  imageUrl = "https://via.placeholder.com/300x200?text=No+Image",
  description = "No description available",
  onViewDetails = () => console.log("View Details clicked")
}) => {

  // Format price to display with currency
  const formatPrice = (price) => {
    const numPrice = typeof price === 'string' ? parseFloat(price) : price;
    return isNaN(numPrice) ? '$0.00' : `$${numPrice.toFixed(2)}`;
  };

  // Truncate description if too long
  const truncateDescription = (text, maxLength = 120) => {
    if (!text) return "No description available";
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  // Handle image load error
  const handleImageError = (e) => {
    e.target.src = "https://via.placeholder.com/300x200?text=Image+Not+Found";
  };

  // Handle view details click
  const handleViewDetails = () => {
    if (typeof onViewDetails === 'function') {
      onViewDetails({ name, price, imageUrl, description });
    }
  };

  return (
    <div style={styles.card}>
      {/* Product Image */}
      <div style={styles.imageContainer}>
        <img 
          src={imageUrl} 
          alt={name}
          style={styles.image}
          onError={handleImageError}
        />
        {/* Image overlay for hover effect */}
        <div style={styles.imageOverlay}></div>
      </div>

      {/* Product Information */}
      <div style={styles.content}>
        {/* Product Name */}
        <h3 style={styles.productName}>{name}</h3>
        
        {/* Product Price */}
        <div style={styles.price}>{formatPrice(price)}</div>
        
        {/* Product Description */}
        <p style={styles.description}>
          {truncateDescription(description)}
        </p>
        
        {/* View Details Button */}
        <button 
          style={styles.button}
          onClick={handleViewDetails}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = styles.buttonHover.backgroundColor;
            e.target.style.transform = styles.buttonHover.transform;
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = styles.button.backgroundColor;
            e.target.style.transform = 'translateY(0)';
          }}
        >
          View Details
        </button>
      </div>
    </div>
  );
};

// Styles object
const styles = {
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.07), 0 1px 3px rgba(0, 0, 0, 0.1)',
    overflow: 'hidden',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    maxWidth: '320px',
    margin: '16px',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    border: '1px solid #f0f0f0'
  },
  
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: '200px',
    overflow: 'hidden',
    backgroundColor: '#f8f9fa'
  },
  
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.3s ease'
  },
  
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0)',
    transition: 'background-color 0.3s ease'
  },
  
  content: {
    padding: '20px'
  },
  
  productName: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#2d3748',
    margin: '0 0 8px 0',
    lineHeight: '1.3',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  },
  
  price: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#e53e3e',
    margin: '0 0 12px 0'
  },
  
  description: {
    fontSize: '14px',
    color: '#718096',
    lineHeight: '1.5',
    margin: '0 0 20px 0',
    minHeight: '42px'
  },
  
  button: {
    width: '100%',
    padding: '12px 16px',
    backgroundColor: '#3182ce',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },
  
  buttonHover: {
    backgroundColor: '#2c5aa0',
    transform: 'translateY(-1px)'
  }
};

export default ProductCard;