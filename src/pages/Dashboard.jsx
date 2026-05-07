import React, { useState, useEffect } from 'react';
import { ShoppingBag, Package, List, Database, ArrowRight, TrendingUp, TrendingDown, ArrowUpRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const MOCK_PRODUCTS = [
  { id: 1, title: "iPhone 15 Pro", category: "smartphones", price: 999, stock: 15, thumbnail: "https://cdn.dummyjson.com/product-images/1/thumbnail.jpg" },
  { id: 2, title: "Samsung Galaxy S24", category: "smartphones", price: 899, stock: 22, thumbnail: "https://cdn.dummyjson.com/product-images/2/thumbnail.jpg" },
  { id: 3, title: "MacBook Air M3", category: "laptops", price: 1299, stock: 8, thumbnail: "https://cdn.dummyjson.com/product-images/3/thumbnail.jpg" },
  { id: 4, title: "Sony WH-1000XM5", category: "headphones", price: 349, stock: 35, thumbnail: "https://cdn.dummyjson.com/product-images/4/thumbnail.jpg" },
  { id: 5, title: "iPad Pro M2", category: "tablets", price: 799, stock: 12, thumbnail: "https://cdn.dummyjson.com/product-images/5/thumbnail.jpg" },
  { id: 6, title: "Apple Watch Series 9", category: "wearables", price: 399, stock: 25, thumbnail: "https://cdn.dummyjson.com/product-images/6/thumbnail.jpg" },
  { id: 7, title: "Dell XPS 15", category: "laptops", price: 1899, stock: 5, thumbnail: "https://cdn.dummyjson.com/product-images/7/thumbnail.jpg" },
  { id: 8, title: "Nintendo Switch OLED", category: "gaming", price: 349, stock: 40, thumbnail: "https://cdn.dummyjson.com/product-images/8/thumbnail.jpg" },
  { id: 9, title: "Canon EOS R5", category: "cameras", price: 3899, stock: 3, thumbnail: "https://cdn.dummyjson.com/product-images/9/thumbnail.jpg" },
  { id: 10, title: "Logitech G Pro X", category: "accessories", price: 129, stock: 50, thumbnail: "https://cdn.dummyjson.com/product-images/10/thumbnail.jpg" }
];

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) setCart(JSON.parse(savedCart));

        const response = await fetch('https://dummyjson.com/products');
        if (!response.ok) throw new Error();
        const data = await response.json();
        setProducts(data.products || MOCK_PRODUCTS);
      } catch (e) {
        setProducts(MOCK_PRODUCTS);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalProducts = products.length;
  const totalCategories = new Set(products.map(p => p.category)).size;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

  return (
    <div className="page-content">

      <div className="stats-grid">
        {/* Total Products Card */}
        <div className="premium-card" style={{ '--card-gradient': 'linear-gradient(90deg, #6366f1, #818cf8)' }}>
          <div className="premium-icon-box" style={{ background: '#eef2ff', color: '#6366f1' }}>
            <Package size={28} />
          </div>
          <div className="premium-info">
            <span className="premium-label">Total Inventory</span>
            <span className="premium-value">{totalProducts}</span>
          </div>
          <div className="premium-trend" style={{ color: '#10b981' }}>
            <TrendingUp size={16} />
            <span>+12.5% vs last month</span>
          </div>
        </div>

        {/* Total Categories Card */}
        <div className="premium-card" style={{ '--card-gradient': 'linear-gradient(90deg, #8b5cf6, #a78bfa)' }}>
          <div className="premium-icon-box" style={{ background: '#f5f3ff', color: '#8b5cf6' }}>
            <List size={28} />
          </div>
          <div className="premium-info">
            <span className="premium-label">Product Categories</span>
            <span className="premium-value">{totalCategories}</span>
          </div>
          <div className="premium-trend" style={{ color: '#6366f1' }}>
            <ArrowUpRight size={16} />
            <span>Across 4 departments</span>
          </div>
        </div>

        {/* Total Stock Card */}
        <div className="premium-card" style={{ '--card-gradient': 'linear-gradient(90deg, #ec4899, #f472b6)' }}>
          <div className="premium-icon-box" style={{ background: '#fdf2f8', color: '#ec4899' }}>
            <Database size={28} />
          </div>
          <div className="premium-info">
            <span className="premium-label">Warehouse Stock</span>
            <span className="premium-value">{totalStock.toLocaleString()}</span>
          </div>
          <div className="premium-trend" style={{ color: '#ef4444' }}>
            <TrendingDown size={16} />
            <span>Low stock alert: 3 items</span>
          </div>
        </div>
      </div>

      <div className="dashboard-sections" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div className="table-container" style={{ margin: 0, padding: '2rem', borderRadius: '1.5rem' }}>
          <div className="page-header" style={{ marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e293b' }}>Operational Control</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <NavLink to="/dashboard/page1" className="view-card-btn" style={{ justifyContent: 'space-between', width: '100%', padding: '1.25rem', borderRadius: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ padding: '0.5rem', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '0.5rem' }}>
                  <Package size={18} />
                </div>
                <span>Inventory Management</span>
              </div>
              <ArrowRight size={18} />
            </NavLink>
            <NavLink to="/dashboard/page2" className="view-card-btn" style={{ justifyContent: 'space-between', width: '100%', padding: '1.25rem', borderRadius: '1rem', backgroundColor: '#f8fafc', color: '#475569', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ padding: '0.5rem', backgroundColor: '#e2e8f0', borderRadius: '0.5rem' }}>
                  <ShoppingBag size={18} />
                </div>
                <span>Customer Cart Audit</span>
              </div>
              <ArrowRight size={18} />
            </NavLink>
          </div>
        </div>

        <div className="table-container" style={{ margin: 0, padding: '2rem', borderRadius: '1.5rem' }}>
          <div className="page-header" style={{ marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e293b' }}>System Health</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', backgroundColor: '#f8fafc', borderRadius: '0.75rem' }}>
              <span style={{ color: '#64748b', fontWeight: 600 }}>API Status</span>
              <span style={{ padding: '0.25rem 0.75rem', backgroundColor: '#ecfdf5', color: '#10b981', borderRadius: '1rem', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>
                Operational
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', backgroundColor: '#f8fafc', borderRadius: '0.75rem' }}>
              <span style={{ color: '#64748b', fontWeight: 600 }}>Last Sync</span>
              <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>2 minutes ago</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', backgroundColor: '#f8fafc', borderRadius: '0.75rem' }}>
              <span style={{ color: '#64748b', fontWeight: 600 }}>Database</span>
              <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>Healthy</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
