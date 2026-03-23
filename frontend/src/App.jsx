import { useEffect, useMemo, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import ProductPage from './components/ProductPage';

const API_URL = 'http://localhost:5000';

function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [editingProduct, setEditingProduct] = useState(null);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 4;

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError('');

      const params = new URLSearchParams();
      if (search.trim()) params.append('search', search.trim());
      if (categoryFilter !== 'All') params.append('category', categoryFilter);

      const response = await fetch(`${API_URL}/products?${params.toString()}`);
      if (!response.ok) {
        throw new Error('Không thể tải danh sách sản phẩm.');
      }

      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
    fetchProducts();
  }, [search, categoryFilter]);

  const categories = useMemo(() => {
    const uniqueCategories = new Set(products.map((product) => product.category));
    return ['All', ...uniqueCategories];
  }, [products]);

  const totalPages = Math.ceil(products.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = products.slice(startIndex, startIndex + itemsPerPage);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const handleSubmitProduct = async (payload) => {
    try {
      setSubmitError('');

      const url = editingProduct
        ? `${API_URL}/products/${editingProduct.id}`
        : `${API_URL}/products`;

      const method = editingProduct ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Có lỗi xảy ra khi lưu sản phẩm.');
      }

      setEditingProduct(null);
      await fetchProducts();
      return true;
    } catch (err) {
      setSubmitError(err.message);
      return false;
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Bạn có chắc muốn xóa sản phẩm này?');
    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/products/${id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Xóa thất bại.');
      }

      await fetchProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Danh sách sản phẩm</h1>
        <button className="secondary" onClick={fetchProducts}>
          Tải lại
        </button>
      </header>

      <div className="layout">
        <div className="left-column">
          <div className="dashboard-card">
            <h2>{editingProduct ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}</h2>
            <ProductForm
              onSubmit={handleSubmitProduct}
              editingProduct={editingProduct}
              onCancel={() => setEditingProduct(null)}
            />
          </div>

          {submitError && <p className="error-text global-error">{submitError}</p>}

          <div className="dashboard-card toolbar">
            <h2>Tìm kiếm & lọc</h2>
            <div className="toolbar-controls">
              <input
                placeholder="Search sản phẩm..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="right-column">
          <div className="list-header">
            <h2>Danh sách sản phẩm</h2>
            <span>{products.length} sản phẩm</span>
          </div>

          {loading && <div className="dashboard-card">Đang tải dữ liệu...</div>}
          {error && <p className="error-text global-error">{error}</p>}

          {!loading && !error && (
            <>
              <ProductList
                products={currentProducts}
                onDelete={handleDelete}
                onEdit={setEditingProduct}
              />

              <div className="pagination">
                <button onClick={handlePrevPage} disabled={currentPage === 1}>
                  &lt;
                </button>

                <span className="page-indicator">
                  Trang {currentPage} / {totalPages || 1}
                </span>

                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages || totalPages === 0}
                >
                  &gt;
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/product/:id" element={<ProductPage />} />
    </Routes>
  );
}