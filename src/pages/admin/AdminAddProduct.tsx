import { useState } from "react";

const AdminAddProduct = () => {
  const [form, setForm] = useState({
    name: "",
    category_id: "",
    price: "",
    stock: "",
    description: "",
    image: "",
    product_type: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitProduct = async (e: any) => {
    e.preventDefault();

    const res = await fetch(
      "http://localhost:5001/api/admin/add-product",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      }
    );

    const data = await res.json();

    if (data.success) {
      alert("✅ Product Added Successfully");
      setForm({
        name: "",
        category_id: "",
        price: "",
        stock: "",
        description: "",
        image: "",
        product_type: "",
      });
    } else {
      alert("❌ Failed to add product");
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Add Product</h2>

      <form onSubmit={submitProduct} style={{ maxWidth: 400 }}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <br /><br />

        <input name="category_id" placeholder="Category ID" value={form.category_id} onChange={handleChange} />
        <br /><br />

        <input name="price" placeholder="Price" value={form.price} onChange={handleChange} required />
        <br /><br />

        <input name="stock" placeholder="Stock" value={form.stock} onChange={handleChange} required />
        <br /><br />

        <input name="product_type" placeholder="Product Type" value={form.product_type} onChange={handleChange} />
        <br /><br />

        <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} />
        <br /><br />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">Add Product</button>
      </form>
    </div>
  );
};

export default AdminAddProduct;
