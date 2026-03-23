import { useState } from 'react';

export default function ProductDetail({ product, loading, error, onClose }) {
  const [selectedStorage, setSelectedStorage] = useState('256GB');
  const [selectedColor, setSelectedColor] = useState('Tím');

  if (loading) {
    return <div className="product-detail-page">Đang tải chi tiết sản phẩm...</div>;
  }

  if (error) {
    return <div className="product-detail-page">{error}</div>;
  }

  if (!product) {
    return <div className="product-detail-page">Chưa chọn sản phẩm nào.</div>;
  }

  const storageOptions = ['128GB', '256GB', '512GB'];
  const colorOptions = ['Tím', 'Đen', 'Bạc'];

  return (
    <div className="product-detail-page">
      <div className="pd-topbar">
        <div>
          <div className="pd-breadcrumb">
            Trang chủ / Danh sách sản phẩm / {product.name}
          </div>
          <h1 className="pd-title">{product.name} | Chính hãng</h1>
        </div>

        <button onClick={onClose}>Đóng</button>
      </div>

      <div className="pd-main">
        <div className="pd-left">
          <div className="pd-gallery-card">
            <img src={product.image} alt={product.name} className="pd-main-image" />
          </div>

          <div className="pd-thumb-row">
            <div className="pd-thumb active">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="pd-thumb">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="pd-thumb">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="pd-thumb">
              <img src={product.image} alt={product.name} />
            </div>
          </div>

          <div className="pd-commitments">
            <div className="pd-box">
              <h3>Cam kết sản phẩm</h3>
              <ul>
                <li>Mới, đầy đủ phụ kiện từ nhà sản xuất</li>
                <li>Bảo hành chính hãng</li>
                <li>Hỗ trợ đổi trả nếu có lỗi</li>
              </ul>
            </div>

            <div className="pd-box">
              <h3>Thông số kỹ thuật</h3>
              <div className="pd-specs">
                <div className="pd-spec-row">
                  <span>Tên sản phẩm</span>
                  <strong>{product.name}</strong>
                </div>
                <div className="pd-spec-row">
                  <span>Category</span>
                  <strong>{product.category}</strong>
                </div>
                <div className="pd-spec-row">
                  <span>Giá</span>
                  <strong>${product.price}</strong>
                </div>
                <div className="pd-spec-row">
                  <span>Stock</span>
                  <strong>{product.stock}</strong>
                </div>
                <div className="pd-spec-row">
                  <span>ID</span>
                  <strong>{product.id}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pd-right">
          <div className="pd-price-card">
            <div className="pd-price-main">
              <span className="pd-price-label">Giá sản phẩm</span>
              <div className="pd-price-value">${product.price}</div>
              <div className="pd-price-old">${Number(product.price) + 100}</div>
            </div>

            <div className="pd-price-sub">
              <span>Thu cũ lên đời chỉ từ</span>
              <strong>${Math.max(Number(product.price) - 200, 0)}</strong>
            </div>
          </div>

          <div className="pd-section">
            <h3>Phiên bản</h3>
            <div className="pd-option-grid">
              {storageOptions.map((item) => (
                <button
                  key={item}
                  className={`pd-option-btn ${selectedStorage === item ? 'active' : ''}`}
                  onClick={() => setSelectedStorage(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="pd-section">
            <h3>Màu sắc</h3>
            <div className="pd-option-grid colors">
              {colorOptions.map((item) => (
                <button
                  key={item}
                  className={`pd-option-btn ${selectedColor === item ? 'active' : ''}`}
                  onClick={() => setSelectedColor(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="pd-box shipping-box">
            <h3>Thông tin vận chuyển</h3>
            <p>Giao nhanh trong ngày hoặc nhận tại cửa hàng.</p>
            <p>Số lượng còn lại: <strong>{product.stock}</strong></p>
          </div>

          <div className="pd-box promo-box">
            <h3>Khuyến mãi hấp dẫn</h3>
            <ul>
              <li>Trả góp 0% qua thẻ tín dụng</li>
              <li>Giảm giá phụ kiện khi mua kèm</li>
              <li>Ưu đãi bảo hành mở rộng</li>
            </ul>
          </div>

          <div className="pd-action-row">
            <button className="pd-buy-now">Mua ngay</button>
            <button className="pd-installment">Trả góp 0%</button>
            <button className="pd-add-cart">Thêm vào giỏ</button>
          </div>
        </div>
      </div>
    </div>
  );
}