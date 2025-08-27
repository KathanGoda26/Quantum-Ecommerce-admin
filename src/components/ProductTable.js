import React, { useState, useEffect } from "react";
import { FaPenToSquare, FaTrash, FaPlus } from "react-icons/fa6";
import api from "../utils/api";
import { toast } from "react-toastify";

const ProductTable = () => {
  const initialForm = {
    name: "",
    price: "",
    category: "",
    brand: "",
    stock: "",
    description: "",
    image: "",
    isFeatured: false,
    isBestSeller: false,
    isNew: false,
    isClothing: false,
    rating: "",
  };

  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingProductId, setEditingProductId] = useState(null);
  const [showProductPopup, setShowProductPopup] = useState(false);

  const fetchProducts = async () => {
    try {
      const res = await api.get("/admin/products");
      setProducts(res.data);
    } catch (err) {
      toast.error("Error loading products.");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleEdit = (product) => {
    setForm({
      ...product,
      rating: product.rating ?? "",
    });
    setEditingProductId(product._id);
    setShowProductPopup(true);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/products/${id}`);
      fetchProducts();
      toast.success("Product deleted successfully.");
    } catch (err) {
      toast.error("Error deleting product.");
    }
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      if (key === "image" && typeof value === "object") {
        formData.append(key, value);
      } else {
        formData.append(key, value);
      }
    });

    try {
      if (editingProductId) {
        await api.put(`/admin/products/${editingProductId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Product updated successfully.");
      } else {
        await api.post("/admin/products", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Product added successfully.");
      }

      setForm(initialForm);
      setEditingProductId(null);
      setShowProductPopup(false);
      fetchProducts();
    } catch (err) {
      toast.error("Error saving product.");
    }
  };

  return (
    <>
      {showProductPopup && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
          onClick={() => setShowProductPopup(false)}
        >
          <div
            style={{
              backgroundColor: "#fff",
              padding: "30px",
              borderRadius: "12px",
              boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
              minWidth: "400px",
              maxWidth: "600px",
              width: "100%",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ marginBottom: "18px", alignSelf: "flex-start" }}>
              {editingProductId ? "Edit Product" : "Add Product"}
            </h2>
            <form
              onSubmit={handleProductSubmit}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                width: "100%",
                maxWidth: "500px",
              }}
            >
              {[
                { name: "name", placeholder: "Product Name" },
                { name: "price", placeholder: "Price", type: "number" },
                { name: "category", placeholder: "Category" },
                { name: "brand", placeholder: "Brand" },
                {
                  name: "rating",
                  placeholder: "Rating (0 - 5)",
                  type: "number",
                  min: 0,
                  max: 5,
                  step: 0.1,
                },
                { name: "stock", placeholder: "Stock", type: "number" },
              ].map(({ name, placeholder, ...rest }) => (
                <input
                  key={name}
                  name={name}
                  value={form[name]}
                  onChange={handleInputChange}
                  placeholder={placeholder}
                  required
                  style={{
                    padding: "10px",
                    borderRadius: "6px",
                    border: "1px solid #d1d5db",
                  }}
                  {...rest}
                />
              ))}

              <textarea
                name="description"
                value={form.description}
                onChange={handleInputChange}
                placeholder="Description"
                required
                style={{
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #d1d5db",
                  minHeight: "60px",
                  resize: "vertical",
                }}
              />

              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, image: e.target.files[0] }))
                }
                required={!editingProductId}
                style={{
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #d1d5db",
                }}
              />

              <div>
                {["isFeatured", "isBestSeller", "isNew", "isClothing"].map(
                  (key) => (
                    <label key={key} style={{ marginRight: "10px" }}>
                      <input
                        type="checkbox"
                        name={key}
                        checked={form[key]}
                        onChange={handleInputChange}
                      />
                      {key.replace("is", "")}
                    </label>
                  )
                )}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "10px",
                  marginTop: "10px",
                }}
              >
                <button
                  type="button"
                  onClick={() => setShowProductPopup(false)}
                  style={{
                    backgroundColor: "#efefef",
                    color: "#222",
                    padding: "10px 18px",
                    borderRadius: "6px",
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    backgroundColor: "#2563eb",
                    color: "#fff",
                    padding: "10px 18px",
                    borderRadius: "6px",
                  }}
                >
                  {editingProductId ? "Update Product" : "Add Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div style={{ marginBottom: "20px", textAlign: "right" }}>
        <button
          onClick={() => {
            setEditingProductId(null);
            setForm(initialForm);
            setShowProductPopup(true);
          }}
          style={{
            backgroundColor: "#2563eb",
            color: "#fff",
            padding: "10px 18px",
            borderRadius: "6px",
            fontWeight: "600",
            border: "none",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <FaPlus /> Add Product
        </button>
      </div>

      <table
        style={{
          width: "100%",
          marginTop: "10px",
          borderCollapse: "collapse",
          backgroundColor: "#fff",
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        }}
      >
        <thead>
          <tr>
            {[
              "Name",
              "Price",
              "Stock",
              "Category",
              "Brand",
              "Rating",
              "Actions",
            ].map((head) => (
              <th
                key={head}
                style={{
                  textAlign: "left",
                  padding: "10px",
                  borderBottom: "1px solid #e5e7eb",
                  backgroundColor: "#d4d4d4ff",
                  border: "1px solid #000"
                }}
              >
                {head}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td style={{ padding: "10px", border: "1px solid #000" }}>{p.name}</td>
              <td style={{ padding: "10px", border: "1px solid #000" }}>₹{p.price}</td>
              <td style={{ padding: "10px", border: "1px solid #000" }}>
                {p.stock === 0 ? (
                  <span style={{ color: "red", fontWeight: "600" }}>
                    Out of Stock
                  </span>
                ) : p.stock <= 5 ? (
                  <span style={{ color: "orange", fontWeight: "500" }}>
                    Low Stock ({p.stock})
                  </span>
                ) : (
                  <span style={{ color: "black" }}>{p.stock}</span>
                )}
              </td>
              <td style={{ padding: "10px", border: "1px solid #000" }}>{p.category}</td>
              <td style={{ padding: "10px", border: "1px solid #000" }}>{p.brand}</td>
              <td style={{ padding: "10px", border: "1px solid #000" }}>
                {p.rating !== undefined
                  ? parseFloat(p.rating).toFixed(1)
                  : "0.0"}
              </td>
              <td style={{ padding: "10px", border: "1px solid #000" }}>
                <button
                  onClick={() => handleEdit(p)}
                  style={{
                    marginRight: "10px",
                    backgroundColor: "#10b981",
                    color: "#fff",
                    border: "none",
                    padding: "6px 10px",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  <FaPenToSquare />
                </button>
                <button
                  onClick={() => handleDelete(p._id)}
                  style={{
                    backgroundColor: "#ef4444",
                    color: "#fff",
                    border: "none",
                    padding: "6px 10px",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  <FaTrash />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default ProductTable;
