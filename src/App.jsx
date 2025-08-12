import React, { useState, useEffect } from 'react';
import './App.css';

function ProductCatalog() {
  const [allProducts, setAllProducts] = useState([]);
  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [userSearchTerm, setUserSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState(null);

  useEffect(() => {
    const getProducts = async () => {
      try {
        setIsLoading(true);
        setFetchError(null);
        const apiResponse = await fetch('https://fakestoreapi.com/products');
        if (!apiResponse.ok) {
          throw new Error('Failed to fetch products');
        }
        const productsData = await apiResponse.json();
        setAllProducts(productsData);
        setDisplayedProducts(productsData);
      } catch (error) {
        setFetchError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    getProducts();
  }, []);

  useEffect(() => {
    if (userSearchTerm.trim() === '') {
      setDisplayedProducts(allProducts);
    } else {
      const filteredProducts = allProducts.filter(product =>
        product.title.toLowerCase().includes(userSearchTerm.toLowerCase())
      );
      setDisplayedProducts(filteredProducts);
    }
  }, [userSearchTerm, allProducts]);

  const handleSearchInputChange = (event) => {
    setUserSearchTerm(event.target.value);
  };

  const resetSearchFilter = () => {
    setUserSearchTerm('');
  };

  return (
    <div className="product-catalog-container">
      <h1>Product Catalog</h1>
      
      <div className="search-controls">
        <input
          type="text"
          placeholder="Search products..."
          value={userSearchTerm}
          onChange={handleSearchInputChange}
          className="search-input-field"
        />
        {userSearchTerm && (
          <button onClick={resetSearchFilter} className="reset-search-button">
            Clear Search
          </button>
        )}
      </div>

      {isLoading && <div className="loading-indicator">Loading products...</div>}
      
      {fetchError && (
        <div className="error-message">
          Error: {fetchError}. Please try again later.
        </div>
      )}

      {!isLoading && !fetchError && (
        <>
          {displayedProducts.length === 0 ? (
            <div className="no-products-message">No products found matching your search.</div>
          ) : (
            <div className="products-grid">
              {displayedProducts.map(product => (
                <div key={product.id} className="product-item">
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="product-thumbnail"
                  />
                  <div className="product-details">
                    <h3 className="product-name">{product.title}</h3>
                    <p className="product-price">${product.price.toFixed(2)}</p>
                    <p className="product-category">{product.category}</p>
                    <p className="product-description">
                      {product.description.length > 60 
                        ? `${product.description.substring(0, 60)}...` 
                        : product.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default ProductCatalog;