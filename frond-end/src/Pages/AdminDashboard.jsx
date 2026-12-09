import React, { useEffect, useState } from 'react';
import './Admin.css';
import axiosInstance from '../Services/AxiosConfig';
import AddProduct from './AddProduct';
import EditProduct from './EditProduct';

const Admin = () => {
  const [modal, setModal] = useState(false);
  const [editmodal, setEditmodal] = useState(false);
  const [product, setProduct] = useState({});

  const [data, setData] = useState([]);

  const getToken = () => {
    const token = localStorage.getItem('token');

    return {
      headers: {
        authorization: `Bearer ${token}`,
      },
    };
  };

  const handleDelete = async id => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      await axiosInstance.delete(`/delete/${id}`, getToken());

      alert('Deleted successfully');

      fetchData(); // Refresh product list
    } catch (error) {
      console.log(error);
      alert('Failed to delete product');
    }
  };
  const fetchData = async () => {
    try {
      const response = await axiosInstance.get('/products', getToken());

      if (response.status === 200) {
        setData(response.data.products);
      }
    } catch (error) {
      console.log('Error:', error.response?.data);
      console.log('Status:', error.response?.status);
    }
  };

  useEffect(() => {
    fetchData();
  }, [data]);
  return (
    <div className="admin-layout">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2>
          Admin<span>Panel.</span>
        </h2>

        <p className="menu-title">MENU</p>

        <a href="#dashboard" className="menu-item active">
          <span>▦</span> Dashboard
        </a>

        <a href="#products" className="menu-item">
          <span>□</span> Products
        </a>

        <a href="#orders" className="menu-item">
          <span>▤</span> Orders
        </a>

        <a href="#customers" className="menu-item">
          <span>♙</span> Customers
        </a>

        <p className="menu-title">GENERAL</p>

        <a href="#settings" className="menu-item">
          <span>⚙</span> Settings
        </a>

        <a href="#logout" className="menu-item logout">
          <span>⇥</span> Logout
        </a>
      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-main">
        {/* NAVBAR */}
        <header className="admin-navbar">
          <div>
            <h3>Dashboard Overview</h3>
            <p>Welcome back, Admin!</p>
          </div>

          <div className="admin-profile">
            <div className="profile-avatar">A</div>
            <div>
              <h4>Administrator</h4>
              <p>Admin</p>
            </div>
          </div>
        </header>

        {/* DASHBOARD */}
        <section id="dashboard" className="dashboard-content">
          <div className="stats-grid">
            <div className="stats-card">
              <div className="stats-icon purple">▦</div>
              <p>Total Products</p>
              <h2>120</h2>
              <span>Products available</span>
            </div>

            <div className="stats-card">
              <div className="stats-icon orange">▤</div>
              <p>Total Orders</p>
              <h2>85</h2>
              <span>Orders received</span>
            </div>

            <div className="stats-card">
              <div className="stats-icon green">♙</div>
              <p>Total Customers</p>
              <h2>65</h2>
              <span>Registered users</span>
            </div>

            <div className="stats-card">
              <div className="stats-icon blue">₹</div>
              <p>Total Revenue</p>
              <h2>₹45,000</h2>
              <span>Overall revenue</span>
            </div>
          </div>

          {/* PRODUCT TABLE */}
          <section id="products" className="products-section">
            <div className="products-header">
              <div>
                <h2>Product Management</h2>
                <p>Manage all your store products</p>
              </div>

              <button
                className="add-product-btn"
                onClick={() => {
                  setModal(true);
                }}
              >
                + Add Product
              </button>
            </div>

            <div className="products-toolbar">
              <input type="text" placeholder="Search products..." />

              <select>
                <option>All Products</option>
                <option>Nike</option>
                <option>Adidas</option>
                <option>Puma</option>
              </select>
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Brand</th>
                    <th>Size</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {data.map(product => (
                    <tr key={product._id}>
                      <td>
                        <div className="product-info">
                          <img src={product.image} alt={product.name} />
                          <span>{product.name}</span>
                        </div>
                      </td>

                      <td>{product.brand}</td>
                      <td>{product.size}</td>

                      <td>
                        <div className="action-buttons">
                          <button
                            className="edit-btn"
                            onClick={() => {
                              setEditmodal(true);
                              setProduct(product);
                            }}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(product._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </section>
      </main>
      {modal && (
        <AddProduct
          onClose={() => {
            setModal(false);
          }}
        />
      )}
      {editmodal && (
        <EditProduct
          onClose={() => {
            setEditmodal(false);
          }}
          products={product}
        />
      )}
    </div>
  );
};

export default Admin;
