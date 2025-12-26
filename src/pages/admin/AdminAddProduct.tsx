import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminAddProduct = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    category_id: "",
    price: "",
    stock: "",
    description: "",
    image: "",
    product_type: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const res = await fetch("http://localhost:5001/api/admin/add-product", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        category_id: Number(form.category_id),
        price: Number(form.price),
        stock: Number(form.stock),
      }),
    });

    const data = await res.json();

    if (data.success) {
      alert("Product added successfully");
      navigate("/admin/products"); // ✅ AUTO CHECK IN UI
    } else {
      alert("Failed to add product");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 20 }}>
      <h2>Add Product</h2>

      <input name="name" placeholder="Name" onChange={handleChange} /><br /><br />
      <input name="category_id" placeholder="Category ID" onChange={handleChange} /><br /><br />
      <input name="price" placeholder="Price" onChange={handleChange} /><br /><br />
      <input name="stock" placeholder="Stock" onChange={handleChange} /><br /><br />
      <input name="description" placeholder="Description" onChange={handleChange} /><br /><br />
      <input name="image" placeholder="Image URL" onChange={handleChange} /><br /><br />
      <input name="product_type" placeholder="Product Type" onChange={handleChange} /><br /><br />

      <button onClick={handleSubmit}>Save Product</button>
    </div>
  );
};

export default AdminAddProduct;
