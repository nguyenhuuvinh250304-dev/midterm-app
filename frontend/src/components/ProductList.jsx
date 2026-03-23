import { useNavigate } from 'react-router-dom';

export default function ProductList({ products, onDelete, onEdit }) {
  const navigate = useNavigate();

  if (!products.length) {
    return <div className="empty-state">Không có sản phẩm nào.</div>;
  }

  return (
    <div className="product-list-section">
      <div className="product-grid">
        {products.map((product) => (
          <div className="dashboard-card product-card" key={product.id}>
            <div
              className="product-image-wrap"
              onClick={() => navigate(`/product/${product.id}`)}
              title="Xem chi tiết"
            >
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
              />
              <div className="image-overlay">
                <span className="arrow-icon">→</span>
              </div>
            </div>

            <h3>{product.name}</h3>
            <p><strong>Giá:</strong> ${product.price}</p>
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Stock:</strong> {product.stock}</p>

            <div className="card-actions">
              <button onClick={() => navigate(`/product/${product.id}`)}>
                Chi tiết
              </button>
              <button className="secondary" onClick={() => onEdit(product)}>
                Sửa
              </button>
              <button className="danger" onClick={() => onDelete(product.id)}>
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}