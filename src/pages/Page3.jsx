import React, { useState, useEffect } from 'react';
import { Search, Sparkles, LayoutGrid, ArrowRight } from 'lucide-react';

// Premium Category Data with High-Quality Images
const MOCK_CATEGORIES = [
  { name: "smartphones", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop", count: 12 },
  { name: "laptops", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800&auto=format&fit=crop", count: 8 },
  { name: "fragrances", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop", count: 15 },
  { name: "skincare", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop", count: 20 },
  { name: "groceries", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop", count: 45 },
  { name: "home-decoration", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800&auto=format&fit=crop", count: 30 },
  { name: "furniture", image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop", count: 10 },
  { name: "tops", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop", count: 25 },
  { name: "womens-dresses", image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop", count: 18 },
  { name: "womens-shoes", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop", count: 22 },
  { name: "mens-shirts", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&auto=format&fit=crop", count: 15 },
  { name: "mens-shoes", image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=800&auto=format&fit=crop", count: 20 },
  { name: "mens-watches", image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?q=80&w=800&auto=format&fit=crop", count: 12 },
  { name: "womens-watches", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=800&auto=format&fit=crop", count: 10 },
  { name: "womens-bags", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop", count: 14 },
  { name: "womens-jewellery", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop", count: 25 },
  { name: "sunglasses", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=800&auto=format&fit=crop", count: 15 },
  { name: "automotive", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=800&auto=format&fit=crop", count: 10 },
  { name: "motorcycle", image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=800&auto=format&fit=crop", count: 8 },
  { name: "lighting", image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=800&auto=format&fit=crop", count: 12 }
];

export default function Page3() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchCategories = async () => {
      setLoading(true);
      try {
        const response = await fetch('https://dummyjson.com/products');
        const data = await response.json();
        const productsList = data.products || [];

        // Extract unique categories and counts
        const categoryCounts = productsList.reduce((acc, product) => {
          acc[product.category] = (acc[product.category] || 0) + 1;
          return acc;
        }, {});

        // Map categories to mock data to get images
        const categoryArray = Object.keys(categoryCounts).map(name => {
          const mockData = MOCK_CATEGORIES.find(m => m.name === name);
          return {
            name,
            count: categoryCounts[name],
            image: mockData ? mockData.image : `https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop`
          };
        });

        // Use the comprehensive mock set as base, but update counts from API where available
        const finalCategories = MOCK_CATEGORIES.map(mockCat => {
          if (categoryCounts[mockCat.name]) {
            return { ...mockCat, count: categoryCounts[mockCat.name] };
          }
          return mockCat;
        });

        setCategories(finalCategories);
      } catch (error) {
        setCategories(MOCK_CATEGORIES);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const filteredCategories = categories.filter(cat =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-content">
      <div className="page-header" style={{ marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
          <div style={{ padding: '0.75rem', backgroundColor: '#eef2ff', borderRadius: '1rem', color: 'var(--primary)' }}>
            <LayoutGrid size={24} />
          </div>
          <h1 style={{ margin: 0, fontSize: '2.5rem', fontWeight: 800 }}>Explore Categories</h1>
        </div>
        <p style={{ color: '#64748b', fontSize: '1.1rem' }}>
          Browse our curated collections and discover amazing products across all departments.
        </p>
      </div>

      <div className="table-toolbar" style={{ backgroundColor: 'white', padding: '1.25rem', borderRadius: '1.25rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '450px' }}>
          <Search
            size={20}
            style={{
              position: 'absolute',
              left: '1.25rem',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#94a3b8'
            }}
          />
          <input
            type="text"
            className="search-input"
            placeholder="Search by collection name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              paddingLeft: '3rem',
              maxWidth: 'none',
              height: '50px',
              fontSize: '1rem',
              borderRadius: '0.875rem'
            }}
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontWeight: 600 }}>
          <Sparkles size={18} color="var(--primary)" />
          <span>{filteredCategories.length} Collections found</span>
        </div>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      ) : (
        <div className="category-explorer-grid">
          {filteredCategories.map((category, index) => (
            <div
              key={index}
              className="category-premium-card"
              style={{
                animationDelay: `${index * 0.05}s`,
                animation: 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both'
              }}
            >
              <div className="category-image-wrapper">
                <img src={category.image} alt={category.name} />
                <div className="category-overlay">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'white', fontWeight: 700 }}>
                    View Collection <ArrowRight size={16} />
                  </div>
                </div>
              </div>
              <div className="category-content">
                <div className="category-title">{category.name.replace(/-/g, ' ')}</div>
                <div className="category-meta">{category.count} Items Available</div>
              </div>
            </div>
          ))}

          {filteredCategories.length === 0 && (
            <div style={{
              gridColumn: '1 / -1',
              textAlign: 'center',
              padding: '6rem 2rem',
              backgroundColor: 'white',
              borderRadius: '2rem',
              border: '2px dashed #e2e8f0'
            }}>
              <LayoutGrid size={64} color="#cbd5e1" style={{ marginBottom: '1.5rem' }} />
              <h2 style={{ color: '#1e293b', marginBottom: '0.5rem' }}>No results found</h2>
              <p style={{ color: '#64748b' }}>We couldn't find any categories matching "{searchTerm}"</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
