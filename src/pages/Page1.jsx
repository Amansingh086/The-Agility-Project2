import React, { useState, useEffect } from 'react';
import { Search, LayoutGrid, X, Plus, Minus, ShoppingCart, ShoppingBag, ArrowLeft, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';

// Premium Mock Data Fallback in case of CORS/API issues
const MOCK_PRODUCTS = [
  { id: 1, title: "iPhone 15 Pro", category: "smartphones", price: 999, stock: 15, thumbnail: "https://cdn.dummyjson.com/product-images/1/thumbnail.jpg", description: "The latest iPhone with Titanium design and A17 Pro chip.", discountPercentage: 10, rating: 4.8 },
  { id: 2, title: "Samsung Galaxy S24", category: "smartphones", price: 899, stock: 22, thumbnail: "https://cdn.dummyjson.com/product-images/2/thumbnail.jpg", description: "AI-powered smartphone with stunning display.", discountPercentage: 12, rating: 4.7 },
  { id: 3, title: "MacBook Air M3", category: "laptops", price: 1299, stock: 8, thumbnail: "https://cdn.dummyjson.com/product-images/3/thumbnail.jpg", description: "Powerful and portable laptop for creative professionals.", discountPercentage: 5, rating: 4.9 },
  { id: 4, title: "Sony WH-1000XM5", category: "headphones", price: 349, stock: 35, thumbnail: "https://cdn.dummyjson.com/product-images/4/thumbnail.jpg", description: "Industry-leading noise cancelling headphones.", discountPercentage: 15, rating: 4.8 },
  { id: 5, title: "iPad Pro M2", category: "tablets", price: 799, stock: 12, thumbnail: "https://cdn.dummyjson.com/product-images/5/thumbnail.jpg", description: "Supercharged by the M2 chip for ultimate performance.", discountPercentage: 8, rating: 4.7 },
  { id: 6, title: "Apple Watch Series 9", category: "wearables", price: 399, stock: 25, thumbnail: "https://cdn.dummyjson.com/product-images/6/thumbnail.jpg", description: "The most advanced Apple Watch yet.", discountPercentage: 10, rating: 4.6 },
  { id: 7, title: "Dell XPS 15", category: "laptops", price: 1899, stock: 5, thumbnail: "https://cdn.dummyjson.com/product-images/7/thumbnail.jpg", description: "Stunning design meets powerful performance.", discountPercentage: 7, rating: 4.5 },
  { id: 8, title: "Nintendo Switch OLED", category: "gaming", price: 349, stock: 40, thumbnail: "https://cdn.dummyjson.com/product-images/8/thumbnail.jpg", description: "Vibrant OLED screen for better gaming on the go.", discountPercentage: 0, rating: 4.8 },
  { id: 9, title: "Canon EOS R5", category: "cameras", price: 3899, stock: 3, thumbnail: "https://cdn.dummyjson.com/product-images/9/thumbnail.jpg", description: "Professional full-frame mirrorless camera.", discountPercentage: 5, rating: 4.9 },
  { id: 10, title: "Logitech G Pro X", category: "accessories", price: 129, stock: 50, thumbnail: "https://cdn.dummyjson.com/product-images/10/thumbnail.jpg", description: "Precision gaming mouse for eSports athletes.", discountPercentage: 20, rating: 4.7 }
];

export default function Page1() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('products'); // 'products' or 'cart'
  
  // Pagination States
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  
  // Load cart from localStorage
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem('cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (e) {
      console.error("Failed to load cart:", e);
      return [];
    }
  });
  
  // Modal States
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await fetch('https://dummyjson.com/products');
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        setProducts(data.products || MOCK_PRODUCTS);
      } catch (error) {
        console.error('Error fetching products:', error);
        // Use Mock Data if API fails
        setProducts(MOCK_PRODUCTS);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Reset to page 1 when search term or items per page changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, itemsPerPage]);

  const handleView = (product) => {
    setSelectedProduct(product);
    setQuantity(1);
    setActiveTab('description');
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
    setSelectedProduct(null);
  };

  const addToCart = () => {
    if (!selectedProduct) return;

    const itemInCart = cart.find(item => item.id === selectedProduct.id);
    const alreadyInCart = itemInCart ? itemInCart.quantity : 0;
    const availableToAdd = selectedProduct.stock - alreadyInCart;

    if (quantity > availableToAdd) {
      toast.error(`Cannot add more than ${availableToAdd} items.`);
      return;
    }

    const cartItem = {
      id: selectedProduct.id,
      title: selectedProduct.title,
      category: selectedProduct.category,
      price: selectedProduct.price,
      quantity: quantity,
      total: (selectedProduct.price * quantity)
    };

    setCart(prevCart => {
      const existingItemIndex = prevCart.findIndex(item => item.id === cartItem.id);
      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        const existingItem = newCart[existingItemIndex];
        const newQuantity = existingItem.quantity + quantity;
        newCart[existingItemIndex] = {
          ...existingItem,
          quantity: newQuantity,
          total: (existingItem.price * newQuantity)
        };
        return newCart;
      }
      return [...prevCart, cartItem];
    });

    toast.success(`${quantity} ${selectedProduct.title} added to cart!`);
    closePopup();
  };

  const removeFromCart = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
    toast.error('Item removed from cart');
  };

  const filteredProducts = products.filter((product) =>
    product.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination Logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  // Inventory logic for modal
  const itemInCart = cart.find(item => item.id === selectedProduct?.id);
  const alreadyInCart = itemInCart ? itemInCart.quantity : 0;
  const availableToAdd = selectedProduct ? selectedProduct.stock - alreadyInCart : 0;

  return (
    <div className="page-content">
      <header className="page-header">
        <h1>{viewMode === 'products' ? 'Inventory Manager' : 'Your Shopping Cart'}</h1>
        <p>{viewMode === 'products' ? 'Full control over your product catalog' : 'Review items before checkout'}</p>
      </header>

      <div className="table-toolbar">
        <button 
          className="view-card-btn" 
          onClick={() => setViewMode(viewMode === 'products' ? 'cart' : 'products')}
        >
          {viewMode === 'products' ? (
            <>
              <ShoppingBag size={18} />
              <span>View Cart</span>
              {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
            </>
          ) : (
            <>
              <ArrowLeft size={18} />
              <span>Back to Inventory</span>
            </>
          )}
        </button>

        {viewMode === 'products' && (
          <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
            <Search 
              size={18} 
              style={{ 
                position: 'absolute', 
                left: '0.75rem', 
                top: '50%', 
                transform: 'translateY(-50%)',
                color: '#94a3b8'
              }} 
            />
            <input
              type="text"
              className="search-input"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '2.5rem' }}
            />
          </div>
        )}
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      ) : (
        <>
          {viewMode === 'products' ? (
            <div className="table-container" style={{ paddingBottom: '1rem' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {currentItems.length > 0 ? (
                    currentItems.map((product) => (
                      <tr key={product.id}>
                        <td>#{product.id}</td>
                        <td style={{ fontWeight: 600 }}>{product.title}</td>
                        <td>
                          <span style={{ 
                            padding: '0.25rem 0.5rem', 
                            backgroundColor: '#f1f5f9', 
                            borderRadius: '0.375rem',
                            fontSize: '0.75rem',
                            textTransform: 'capitalize'
                          }}>
                            {product.category}
                          </span>
                        </td>
                        <td style={{ color: '#0f172a', fontWeight: 600 }}>${product.price}</td>
                        <td>
                          <span style={{ 
                            color: product.stock < 10 ? '#ef4444' : '#10b981',
                            fontWeight: 500
                          }}>
                            {product.stock} in stock
                          </span>
                        </td>
                        <td>
                          <button className="view-btn" onClick={() => handleView(product)}>
                            View
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
                        No products found matching your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              {/* Pagination UI */}
              {filteredProducts.length > 0 && (
                <div className="pagination-container" style={{ padding: '1.5rem' }}>
                  <div className="page-size-selector">
                    <span className="pagination-info">Show</span>
                    <select 
                      className="page-size-select"
                      value={itemsPerPage}
                      onChange={(e) => setItemsPerPage(Number(e.target.value))}
                    >
                      <option value={10}>10</option>
                      <option value={20}>20</option>
                      <option value={50}>50</option>
                    </select>
                    <span className="pagination-info">per page</span>
                  </div>

                  <div className="pagination-info">
                    Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredProducts.length)} of {filteredProducts.length} entries
                  </div>

                  <div className="pagination-controls">
                    <button 
                      className="page-btn"
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft size={18} />
                    </button>
                    
                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                      .filter(page => {
                        return page === 1 || page === totalPages || (page >= currentPage - 1 && page <= currentPage + 1);
                      })
                      .map((page, index, array) => {
                        const showDots = index > 0 && page - array[index - 1] > 1;
                        return (
                          <React.Fragment key={page}>
                            {showDots && <span style={{ color: '#cbd5e1' }}>...</span>}
                            <button 
                              className={`page-btn ${currentPage === page ? 'active' : ''}`}
                              onClick={() => setCurrentPage(page)}
                            >
                              {page}
                            </button>
                          </React.Fragment>
                        );
                      })
                    }

                    <button 
                      className="page-btn"
                      onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                      disabled={currentPage === totalPages}
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="table-container">
              {cart.length > 0 ? (
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Quantity</th>
                      <th>Total</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map((item) => (
                      <tr key={item.id}>
                        <td>#{item.id}</td>
                        <td style={{ fontWeight: 600 }}>{item.title}</td>
                        <td>
                          <span style={{ 
                            padding: '0.25rem 0.5rem', 
                            backgroundColor: '#f1f5f9', 
                            borderRadius: '0.375rem',
                            fontSize: '0.75rem',
                            textTransform: 'capitalize'
                          }}>
                            {item.category}
                          </span>
                        </td>
                        <td style={{ fontWeight: 600 }}>{item.quantity}</td>
                        <td style={{ color: 'var(--primary)', fontWeight: 700 }}>${(item.total || 0).toFixed(2)}</td>
                        <td>
                          <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                            <Trash2 size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                    <tr style={{ backgroundColor: '#f8fafc' }}>
                      <td colSpan="4" style={{ textAlign: 'right', fontWeight: 700, fontSize: '1rem' }}>Grand Total:</td>
                      <td style={{ color: 'var(--primary)', fontWeight: 800, fontSize: '1.25rem' }}>
                        ${cart.reduce((sum, item) => sum + (item.total || 0), 0).toFixed(2)}
                      </td>
                      <td></td>
                    </tr>
                  </tbody>
                </table>
              ) : (
                <div className="empty-cart-container">
                  <div className="empty-cart-icon">
                    <ShoppingBag size={64} strokeWidth={1} />
                  </div>
                  <h2 style={{ color: '#1e293b', marginBottom: '0.5rem' }}>Your cart is empty</h2>
                  <p style={{ color: '#64748b', marginBottom: '2rem' }}>Looks like you haven't added anything to your cart yet.</p>
                  <button className="view-card-btn" style={{ margin: '0 auto' }} onClick={() => setViewMode('products')}>
                    Start Shopping
                  </button>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Product Detail Popup */}
      {isPopupOpen && selectedProduct && (
        <div className="product-modal-overlay" onClick={closePopup}>
          <div className="product-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={closePopup}>
              <X size={20} />
            </button>
            
            <div className="modal-body">
              <div className="modal-image-section">
                <img src={selectedProduct.thumbnail} alt={selectedProduct.title} />
              </div>
              
              <div className="modal-details-section">
                <span className="modal-category">{selectedProduct.category}</span>
                <h2 className="modal-title">{selectedProduct.title}</h2>
                
                <div className="tab-header">
                  <button 
                    className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
                    onClick={() => setActiveTab('description')}
                  >
                    Description
                  </button>
                  <button 
                    className={`tab-btn ${activeTab === 'price' ? 'active' : ''}`}
                    onClick={() => setActiveTab('price')}
                  >
                    Price
                  </button>
                  <button 
                    className={`tab-btn ${activeTab === 'stock' ? 'active' : ''}`}
                    onClick={() => setActiveTab('stock')}
                  >
                    Stock
                  </button>
                </div>
                
                <div className="tab-content">
                  {activeTab === 'description' && <p>{selectedProduct.description}</p>}
                  {activeTab === 'price' && (
                    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f172a' }}>
                      ${selectedProduct.price}
                      <span style={{ fontSize: '0.875rem', color: '#64748b', marginLeft: '0.5rem', fontWeight: 400 }}>
                        (Discount: {selectedProduct.discountPercentage}%)
                      </span>
                    </div>
                  )}
                  {activeTab === 'stock' && (
                    <div>
                      <p>Total Stock: <span style={{ fontWeight: 700 }}>{selectedProduct.stock}</span> items</p>
                      {alreadyInCart > 0 && (
                        <p style={{ color: 'var(--primary)', fontSize: '0.875rem', marginTop: '0.5rem' }}>
                          Currently in your cart: <strong>{alreadyInCart}</strong>
                        </p>
                      )}
                      <p style={{ fontWeight: 500, marginTop: '0.25rem' }}>
                        Remaining available: <span style={{ color: availableToAdd === 0 ? '#ef4444' : '#10b981' }}>{availableToAdd}</span>
                      </p>
                    </div>
                  )}
                </div>
                
                <div className="cart-actions">
                  {availableToAdd > 0 ? (
                    <>
                      <div className="quantity-selector">
                        <button 
                          className="qty-btn" 
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          disabled={quantity <= 1}
                        >
                          <Minus size={16} />
                        </button>
                        <span className="qty-value">{quantity}</span>
                        <button 
                          className="qty-btn" 
                          onClick={() => setQuantity(Math.min(availableToAdd, quantity + 1))}
                          disabled={quantity >= availableToAdd}
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      
                      <button className="add-cart-btn" onClick={addToCart}>
                        <ShoppingCart size={18} />
                        Add to Cart
                      </button>
                    </>
                  ) : (
                    <div style={{ 
                      width: '100%', 
                      padding: '1rem', 
                      backgroundColor: '#fee2e2', 
                      color: '#ef4444', 
                      borderRadius: '0.75rem',
                      textAlign: 'center',
                      fontWeight: 700
                    }}>
                      All available stock for this item is already in your cart.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
