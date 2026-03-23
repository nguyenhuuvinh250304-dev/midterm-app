import { useEffect, useState } from 'react';

const initialForm = {
  name: '',
  category: '',
  price: '',
  image: '',
  stock: '',
};

export default function ProductForm({ onSubmit, editingProduct, onCancel }) {
  const [formData, setFormData] = useState(initialForm);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name,
        category: editingProduct.category,
        price: editingProduct.price,
        image: editingProduct.image,
        stock: editingProduct.stock,
      });
    } else {
      setFormData(initialForm);
    }
  }, [editingProduct]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError('');

    const payload = {
      name: formData.name.trim(),
      category: formData.category.trim(),
      price: Number(formData.price),
      image: formData.image.trim(),
      stock: Number(formData.stock),
    };

    if (!payload.name || !payload.category || !payload.image) {
      setFormError('Vui lòng nhập đầy đủ thông tin.');
      return;
    }

    if (payload.price <= 0) {
      setFormError('Giá phải lớn hơn 0.');
      return;
    }

    if (payload.stock < 0) {
      setFormError('Stock phải lớn hơn hoặc bằng 0.');
      return;
    }

    const success = await onSubmit(payload);
    if (success && !editingProduct) {
      setFormData(initialForm);
    }
  };

  return (
    <div className="card form-card">
      <h2>{editingProduct ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm'}</h2>
      <form onSubmit={handleSubmit} className="product-form">
        <input name="name" placeholder="Tên sản phẩm" value={formData.name} onChange={handleChange} />
        <input name="category" placeholder="Category" value={formData.category} onChange={handleChange} />
        <input name="price" type="number" placeholder="Price" value={formData.price} onChange={handleChange} />
        <input name="image" placeholder="Image URL" value={formData.image} onChange={handleChange} />
        <input name="stock" type="number" placeholder="Stock" value={formData.stock} onChange={handleChange} />

        {formError && <p className="error-text">{formError}</p>}

        <div className="form-actions">
          <button type="submit">{editingProduct ? 'Lưu thay đổi' : 'Thêm mới'}</button>
          {editingProduct && (
            <button type="button" className="secondary" onClick={onCancel}>
              Hủy
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
