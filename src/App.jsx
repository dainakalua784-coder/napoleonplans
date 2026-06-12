import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./index.css";
import Contact from "./pages/Contact";
import Design from "./pages/Design";
import Donate from "./pages/Donate";

/* ================= COOKIES CONSENT COMPONENT ================= */
function CookieConsent() {
  const [showCookies, setShowCookies] = useState(true);

  useEffect(() => {
    const cookieConsent = localStorage.getItem("cookieConsent");
    if (cookieConsent) {
      setShowCookies(false);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setShowCookies(false);
  };

  const handleReject = () => {
    localStorage.setItem("cookieConsent", "rejected");
    setShowCookies(false);
  };

  if (!showCookies) return null;

  return (
    <div className="cookie-consent">
      <div className="cookie-content">
        <div>
          <h4>🍪 Cookie Consent</h4>
          <p>We use cookies to enhance your experience, analyze site traffic, and serve personalized content. By continuing to use this site, you agree to our use of cookies.</p>
        </div>
        <div className="cookie-buttons">
          <button className="cookie-reject" onClick={handleReject}>Reject</button>
          <button className="cookie-accept" onClick={handleAccept}>Accept All</button>
        </div>
      </div>
    </div>
  );
}

/* ================= ADMIN SIDEBAR ================= */
function AdminSidebar({ activeTab, setActiveTab, onLogout, adminData }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "designs", label: "Manage Designs", icon: "🏗️" },
    { id: "upload", label: "Upload Design", icon: "➕" },
    { id: "inquiries", label: "Customer Inquiries", icon: "💬" },
    { id: "visitors", label: "Visitors & Analytics", icon: "📈" },
    { id: "users", label: "Manage Users", icon: "👥" },
    { id: "settings", label: "Settings", icon: "⚙️" },
  ];

  return (
    <div className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <img src="/logo.png" alt="NapoleonPlans" />
          <span>NapoleonPlans</span>
        </div>
        <button className="sidebar-toggle" onClick={() => setSidebarOpen(false)}>✕</button>
      </div>

      <div className="sidebar-menu">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`menu-item ${activeTab === item.id ? "active" : ""}`}
            onClick={() => {
              setActiveTab(item.id);
              setSidebarOpen(false);
            }}
          >
            <span className="menu-icon">{item.icon}</span>
            <span className="menu-label">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="sidebar-footer">
        <div className="admin-info">
          <div className="admin-avatar">{adminData?.email?.charAt(0).toUpperCase()}</div>
          <div>
            <p className="admin-name">{adminData?.name}</p>
            <p className="admin-role">{adminData?.role}</p>
          </div>
        </div>
        <button className="logout-btn" onClick={onLogout}>🚪 Logout</button>
      </div>
    </div>
  );
}

/* ================= ADMIN HEADER ================= */
function AdminHeader({ onSidebarToggle }) {
  return (
    <div className="admin-header">
      <button className="menu-toggle" onClick={onSidebarToggle}>
        <span></span>
        <span></span>
        <span></span>
      </button>
      <h2>NapoleonPlans Admin Panel</h2>
      <div className="admin-header-right">
        <button className="notification-btn">🔔 <span className="badge">3</span></button>
        <button className="profile-btn">👤</button>
      </div>
    </div>
  );
}

/* ================= ADMIN DASHBOARD ================= */
function AdminDashboard() {
  const [stats] = useState({
    totalDesigns: 156,
    totalUsers: 2340,
    totalInquiries: 487,
    totalRevenue: "2,450,000 MWK",
    monthlyGrowth: 12.5,
    activeDesigns: 145,
    pendingInquiries: 23,
    visitorToday: 1245
  });

  const [recentDesigns] = useState([
    { id: 1, title: "Modern Villa", architect: "Alex Johnson", date: "2026-06-10", status: "active" },
    { id: 2, title: "Office Complex", architect: "Maria Chen", date: "2026-06-09", status: "active" },
    { id: 3, title: "Resort Hotel", architect: "David Martinez", date: "2026-06-08", status: "pending" },
  ]);

  return (
    <div className="admin-content">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back! Here's your platform overview.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">📊</div>
          <div className="stat-info">
            <p className="stat-label">Total Designs</p>
            <h3>{stats.totalDesigns}</h3>
            <p className="stat-change">↑ {stats.monthlyGrowth}% this month</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">👥</div>
          <div className="stat-info">
            <p className="stat-label">Total Users</p>
            <h3>{stats.totalUsers}</h3>
            <p className="stat-change">↑ 8.2% from last month</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">💬</div>
          <div className="stat-info">
            <p className="stat-label">Customer Inquiries</p>
            <h3>{stats.totalInquiries}</h3>
            <p className="stat-change">⚠️ {stats.pendingInquiries} pending</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple">💰</div>
          <div className="stat-info">
            <p className="stat-label">Total Revenue</p>
            <h3>{stats.totalRevenue}</h3>
            <p className="stat-change">↑ 5.3% increase</p>
          </div>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Recent Activity</h2>
        <div className="activity-table">
          <table>
            <thead>
              <tr>
                <th>Design Title</th>
                <th>Architect</th>
                <th>Date Added</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {recentDesigns.map((design) => (
                <tr key={design.id}>
                  <td>{design.title}</td>
                  <td>{design.architect}</td>
                  <td>{design.date}</td>
                  <td>
                    <span className={`status-badge ${design.status}`}>
                      {design.status === "active" ? "✓ Active" : "⏳ Pending"}
                    </span>
                  </td>
                  <td>
                    <button className="action-btn">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="analytics-preview">
        <div className="analytics-card">
          <h3>Visitors Today</h3>
          <h2>{stats.visitorToday}</h2>
          <p>vs 1,089 yesterday</p>
        </div>
      </div>
    </div>
  );
}

/* ================= ADMIN MANAGE DESIGNS ================= */
function AdminManageDesigns() {
  const [designs, setDesigns] = useState([
    { id: 1, title: "Modern Minimalist Villa", category: "residential", price: "45,000", status: "active", architect: "Alex Johnson" },
    { id: 2, title: "Commercial Office Complex", category: "commercial", price: "125,000", status: "active", architect: "Maria Chen" },
    { id: 3, title: "Eco-Friendly Resort Hotel", category: "hospitality", price: "200,000", status: "active", architect: "David Martinez" },
    { id: 4, title: "Industrial Warehouse Design", category: "industrial", price: "85,000", status: "pending", architect: "Robert Lee" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredDesigns = designs.filter(design => {
    const matchesSearch = design.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || design.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this design?")) {
      setDesigns(designs.filter(d => d.id !== id));
    }
  };

  const handleApprove = (id) => {
    setDesigns(designs.map(d => d.id === id ? { ...d, status: "active" } : d));
  };

  return (
    <div className="admin-content">
      <div className="content-header">
        <h1>Manage Designs</h1>
        <p>View, edit, and manage all architecture designs on your platform.</p>
      </div>

      <div className="filter-section">
        <input
          type="text"
          placeholder="Search designs by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="filter-select">
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="pending">Pending</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Design Title</th>
              <th>Category</th>
              <th>Architect</th>
              <th>Price (MWK)</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredDesigns.length === 0 ? (
              <tr><td colSpan="6" style={{ textAlign: "center", padding: "20px", color: "#999" }}>No designs found</td></tr>
            ) : (
              filteredDesigns.map((design) => (
                <tr key={design.id}>
                  <td><strong>{design.title}</strong></td>
                  <td>{design.category}</td>
                  <td>{design.architect}</td>
                  <td>{design.price}</td>
                  <td>
                    <span className={`status-badge ${design.status}`}>
                      {design.status === "active" ? "✓ Active" : "⏳ Pending"}
                    </span>
                  </td>
                  <td className="action-buttons">
                    <button className="btn-small edit">✏️ Edit</button>
                    {design.status === "pending" && (
                      <button className="btn-small approve" onClick={() => handleApprove(design.id)}>✓ Approve</button>
                    )}
                    <button className="btn-small delete" onClick={() => handleDelete(design.id)}>🗑️ Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ================= ADMIN UPLOAD DESIGN ================= */
function AdminUploadDesign() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "residential",
    price: "",
    architect: "",
    image: null
  });

  const [uploaded, setUploaded] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Design uploaded:", formData);
    setUploaded(true);
    setTimeout(() => {
      setFormData({
        title: "",
        description: "",
        category: "residential",
        price: "",
        architect: "",
        image: null
      });
      setUploaded(false);
    }, 3000);
  };

  return (
    <div className="admin-content">
      <div className="content-header">
        <h1>Upload New Design</h1>
        <p>Add a new architecture design to the marketplace.</p>
      </div>

      {uploaded && (
        <div className="success-message">
          ✓ Design uploaded successfully! It's now pending approval.
        </div>
      )}

      <div className="form-container">
        <form onSubmit={handleSubmit} className="design-upload-form">
          <div className="form-row">
            <div className="form-group full">
              <label>Design Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Modern Minimalist Villa"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category *</label>
              <select name="category" value={formData.category} onChange={handleChange} required>
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="industrial">Industrial</option>
                <option value="hospitality">Hospitality</option>
                <option value="healthcare">Healthcare</option>
                <option value="educational">Educational</option>
                <option value="mixed-use">Mixed-Use</option>
              </select>
            </div>

            <div className="form-group">
              <label>Architect Name *</label>
              <input
                type="text"
                name="architect"
                value={formData.architect}
                onChange={handleChange}
                placeholder="e.g., Alex Johnson"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Price (MWK) *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="e.g., 45000"
                required
              />
            </div>

            <div className="form-group">
              <label>Design Image *</label>
              <input
                type="file"
                name="image"
                onChange={handleImageChange}
                accept="image/*"
                required
              />
              {formData.image && <p style={{ fontSize: "12px", color: "#2ecc71" }}>✓ {formData.image.name}</p>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group full">
              <label>Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Detailed description of the design..."
                rows="5"
                required
              ></textarea>
            </div>
          </div>

          <button type="submit" className="submit-btn">📤 Upload Design</button>
        </form>
      </div>
    </div>
  );
}

/* ================= ADMIN INQUIRIES ================= */
function AdminInquiries() {
  const [inquiries, setInquiries] = useState([
    { id: 1, name: "John Smith", email: "john@example.com", design: "Modern Villa", message: "Interested in purchasing", date: "2026-06-10", status: "new" },
    { id: 2, name: "Sarah Johnson", email: "sarah@example.com", design: "Office Complex", message: "Need customization", date: "2026-06-09", status: "responded" },
    { id: 3, name: "Mike Wilson", email: "mike@example.com", design: "Resort Hotel", message: "Questions about features", date: "2026-06-08", status: "new" },
  ]);

  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [reply, setReply] = useState("");

  const handleMarkAsResponded = (id) => {
    setInquiries(inquiries.map(i => i.id === id ? { ...i, status: "responded" } : i));
  };

  const handleSendReply = () => {
    console.log("Reply sent:", reply);
    setReply("");
    alert("Reply sent successfully!");
  };

  return (
    <div className="admin-content">
      <div className="content-header">
        <h1>Customer Inquiries</h1>
        <p>Manage customer questions and inquiries about designs.</p>
      </div>

      <div className="inquiries-container">
        <div className="inquiries-list">
          {inquiries.map((inquiry) => (
            <div
              key={inquiry.id}
              className={`inquiry-card ${selectedInquiry?.id === inquiry.id ? "active" : ""} ${inquiry.status === "new" ? "new" : ""}`}
              onClick={() => setSelectedInquiry(inquiry)}
            >
              <h4>{inquiry.name}</h4>
              <p className="inquiry-design">About: {inquiry.design}</p>
              <p className="inquiry-preview">{inquiry.message.substring(0, 50)}...</p>
              <p className="inquiry-date">{inquiry.date}</p>
            </div>
          ))}
        </div>

        {selectedInquiry && (
          <div className="inquiry-details">
            <h2>{selectedInquiry.name}</h2>
            <div className="inquiry-info">
              <p><strong>Email:</strong> {selectedInquiry.email}</p>
              <p><strong>Design Interested:</strong> {selectedInquiry.design}</p>
              <p><strong>Date:</strong> {selectedInquiry.date}</p>
            </div>

            <div className="inquiry-message">
              <h3>Message</h3>
              <p>{selectedInquiry.message}</p>
            </div>

            <div className="inquiry-reply">
              <h3>Send Reply</h3>
              <textarea
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Type your reply here..."
                rows="5"
              ></textarea>
              <div className="reply-actions">
                <button className="btn-reply" onClick={handleSendReply}>Send Reply</button>
                {selectedInquiry.status === "new" && (
                  <button className="btn-mark" onClick={() => handleMarkAsResponded(selectedInquiry.id)}>Mark as Responded</button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ================= ADMIN ANALYTICS ================= */
function AdminAnalytics() {
  const [visitors] = useState([
    { date: "Jun 1", count: 850 },
    { date: "Jun 2", count: 920 },
    { date: "Jun 3", count: 1050 },
    { date: "Jun 4", count: 1200 },
    { date: "Jun 5", count: 1100 },
    { date: "Jun 6", count: 1350 },
    { date: "Jun 7", count: 1245 },
  ]);

  const [topDesigns] = useState([
    { design: "Modern Minimalist Villa", views: 2450, purchases: 45 },
    { design: "Commercial Office Complex", views: 1890, purchases: 28 },
    { design: "Eco-Friendly Resort Hotel", views: 1650, purchases: 32 },
    { design: "Healthcare Medical Center", views: 1200, purchases: 18 },
  ]);

  return (
    <div className="admin-content">
      <div className="content-header">
        <h1>Visitors & Analytics</h1>
        <p>Track website traffic and visitor behavior.</p>
      </div>

      <div className="analytics-section">
        <h2>Weekly Visitor Trends</h2>
        <div className="chart-container">
          <div className="bar-chart">
            {visitors.map((v) => (
              <div key={v.date} className="bar-item">
                <div className="bar" style={{ height: `${(v.count / 1500) * 100}%` }}></div>
                <label>{v.date}</label>
                <span className="value">{v.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="analytics-section">
        <h2>Top Performing Designs</h2>
        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Design Name</th>
                <th>Page Views</th>
                <th>Purchases</th>
                <th>Conversion Rate</th>
              </tr>
            </thead>
            <tbody>
              {topDesigns.map((design, idx) => (
                <tr key={idx}>
                  <td>{design.design}</td>
                  <td>{design.views}</td>
                  <td>{design.purchases}</td>
                  <td>{((design.purchases / design.views) * 100).toFixed(2)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">📊</div>
          <div className="stat-info">
            <p className="stat-label">Avg. Daily Visitors</p>
            <h3>1,087</h3>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green">💳</div>
          <div className="stat-info">
            <p className="stat-label">Total Conversions</p>
            <h3>123</h3>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange">⏱️</div>
          <div className="stat-info">
            <p className="stat-label">Avg. Session Time</p>
            <h3>4m 32s</h3>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple">🔄</div>
          <div className="stat-info">
            <p className="stat-label">Bounce Rate</p>
            <h3>32.5%</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= ADMIN USERS ================= */
function AdminUsers() {
  const [users, setUsers] = useState([
    { id: 1, name: "Alex Johnson", email: "alex@example.com", role: "architect", joinDate: "2026-01-15", status: "active" },
    { id: 2, name: "Maria Chen", email: "maria@example.com", role: "architect", joinDate: "2026-02-20", status: "active" },
    { id: 3, name: "John Smith", email: "john@example.com", role: "buyer", joinDate: "2026-03-10", status: "active" },
    { id: 4, name: "Sarah Williams", email: "sarah@example.com", role: "architect", joinDate: "2026-04-05", status: "inactive" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleStatusToggle = (id) => {
    setUsers(users.map(u =>
      u.id === id ? { ...u, status: u.status === "active" ? "inactive" : "active" } : u
    ));
  };

  return (
    <div className="admin-content">
      <div className="content-header">
        <h1>Manage Users</h1>
        <p>View and manage all registered users on the platform.</p>
      </div>

      <div className="filter-section">
        <input
          type="text"
          placeholder="Search users by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Join Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length === 0 ? (
              <tr><td colSpan="6" style={{ textAlign: "center", padding: "20px", color: "#999" }}>No users found</td></tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td><span className="role-badge">{user.role}</span></td>
                  <td>{user.joinDate}</td>
                  <td>
                    <span className={`status-badge ${user.status}`}>
                      {user.status === "active" ? "✓ Active" : "⊘ Inactive"}
                    </span>
                  </td>
                  <td className="action-buttons">
                    <button className="btn-small view">👁️ View</button>
                    <button className="btn-small" onClick={() => handleStatusToggle(user.id)}>
                      {user.status === "active" ? "🔒 Deactivate" : "🔓 Activate"}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ================= ADMIN SETTINGS ================= */
function AdminSettings() {
  const [settings, setSettings] = useState({
    siteName: "NapoleonPlans",
    siteEmail: "admin@napoleonplans.com",
    sitePhone: "+265 1 123 456 7",
    currency: "MWK",
    maintenanceMode: false,
    emailNotifications: true
  });

  const handleSettingChange = (key, value) => {
    setSettings({ ...settings, [key]: value });
  };

  const handleSave = () => {
    console.log("Settings saved:", settings);
    alert("Settings saved successfully!");
  };

  return (
    <div className="admin-content">
      <div className="content-header">
        <h1>Settings</h1>
        <p>Manage website configuration and preferences.</p>
      </div>

      <div className="form-container">
        <div className="settings-section">
          <h2>General Settings</h2>

          <div className="form-group">
            <label>Site Name</label>
            <input
              type="text"
              value={settings.siteName}
              onChange={(e) => handleSettingChange("siteName", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Admin Email</label>
            <input
              type="email"
              value={settings.siteEmail}
              onChange={(e) => handleSettingChange("siteEmail", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Admin Phone</label>
            <input
              type="tel"
              value={settings.sitePhone}
              onChange={(e) => handleSettingChange("sitePhone", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Currency</label>
            <select value={settings.currency} onChange={(e) => handleSettingChange("currency", e.target.value)}>
              <option value="MWK">Malawi Kwacha (MWK)</option>
              <option value="USD">US Dollar (USD)</option>
              <option value="EUR">Euro (EUR)</option>
              <option value="GBP">British Pound (GBP)</option>
            </select>
          </div>
        </div>

        <div className="settings-section">
          <h2>Features</h2>

          <div className="toggle-group">
            <label>
              <input
                type="checkbox"
                checked={settings.maintenanceMode}
                onChange={(e) => handleSettingChange("maintenanceMode", e.target.checked)}
              />
              <span>Enable Maintenance Mode</span>
            </label>
            <p className="toggle-desc">Website will be temporarily unavailable to visitors</p>
          </div>

          <div className="toggle-group">
            <label>
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={(e) => handleSettingChange("emailNotifications", e.target.checked)}
              />
              <span>Email Notifications</span>
            </label>
            <p className="toggle-desc">Receive email alerts for new inquiries and orders</p>
          </div>
        </div>

        <button className="submit-btn" onClick={handleSave}>💾 Save Settings</button>
      </div>
    </div>
  );
}

/* ================= HOME LAYOUT COMPONENT ================= */
function HomeLayout() {
  const services = [
    { title: 'Architecture Designs', desc: 'Modern, creative, and professional building plans designed by experienced architects.' },
    { title: 'Sell Building Plans', desc: 'Upload and sell your architecture designs securely to clients around the world.' },
    { title: 'Advertise Projects', desc: 'Promote construction companies, properties, and architecture services with premium exposure.' },
    { title: 'Smart Search', desc: 'Find modern house plans, office designs, apartments, and more instantly.' },
    { title: 'Personal Dashboard', desc: 'Track your sales, messages, and client interactions easily.' },
    { title: 'Secure Payments', desc: 'Easy and safe checkout for clients, instant payouts for creators.' }
  ];

  const testimonials = [
    { name: 'Sarah K.', role: 'Architect', text: "NapoleonPlans helped me showcase my designs to a global audience. I've sold over 30 plans in just two months!" },
    { name: 'James R.', role: 'Property Developer', text: 'Smart search and premium advertising options are unmatched. Highly recommended for construction businesses.' },
    { name: 'Maria L.', role: 'Homeowner', text: 'Found the perfect villa design. Easy purchase & download.' },
  ];

  const stats = [
    { value: '875+', label: 'Designs Uploaded' },
    { value: '210+', label: 'Professional Architects' },
    { value: '70K+', label: 'Happy Clients' },
    { value: '4.9', label: 'Average Rating' },
  ];

  const defaultDesigns = [
    {
      id: 1,
      title: 'Modern Minimalist Villa',
      description: 'Contemporary villa design with clean lines and sustainable features.',
      category: 'residential',
      price: '45,000',
      architect_name: 'Alex Johnson',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop'
    },
    {
      id: 2,
      title: 'Commercial Office Complex',
      description: 'State-of-the-art office building with modern amenities.',
      category: 'commercial',
      price: '125,000',
      architect_name: 'Maria Chen',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop'
    },
    {
      id: 3,
      title: 'Eco-Friendly Resort Hotel',
      description: 'Sustainable resort design with beachfront views.',
      category: 'hospitality',
      price: '200,000',
      architect_name: 'David Martinez',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1000&auto=format&fit=crop'
    },
    {
      id: 4,
      title: 'Industrial Warehouse Design',
      description: 'Modern warehouse facility with smart logistics system.',
      category: 'industrial',
      price: '85,000',
      architect_name: 'Robert Lee',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1000&auto=format&fit=crop'
    },
    {
      id: 5,
      title: 'Healthcare Medical Center',
      description: 'Advanced medical facility with cutting-edge infrastructure.',
      category: 'healthcare',
      price: '150,000',
      architect_name: 'Sophie Brown',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1000&auto=format&fit=crop'
    },
    {
      id: 6,
      title: 'Educational Campus Design',
      description: 'Modern school campus with recreational facilities.',
      category: 'educational',
      price: '95,000',
      architect_name: 'Emily Davis',
      image: 'https://images.unsplash.com/photo-1519452575417-564c1401ecc0?q=80&w=1000&auto=format&fit=crop'
    }
  ];

  const [designs, setDesigns] = React.useState(defaultDesigns);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    fetchDesigns();
  }, []);

  const fetchDesigns = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost/napoleonplans/api/get_designs.php");
      const data = await response.json();
      if (data.success && data.designs) {
        setDesigns(data.designs);
      } else {
        setDesigns(defaultDesigns);
      }
    } catch (err) {
      console.error("Error fetching designs:", err);
      setDesigns(defaultDesigns);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-market">Modern Architecture Marketplace</p>
          <h1>Discover & Sell Amazing Building Designs</h1>
          <p className="hero-sub">NapoleonPlans is a modern platform where architects, engineers, and property developers can upload, advertise, and sell premium architecture plans to clients worldwide.</p>
          <div className="hero-search">
            <input type="text" placeholder="Search designs, architects..." />
            <button className="nav-btn-black">Search</button>
          </div>
          <div className="hero-buttons">
            <Link to="/marketplace">
              <button className="nav-btn">Explore Designs</button>
            </Link>
            <Link to="/contact">
              <button className="nav-btn border">Get Started</button>
            </Link>
          </div>
        </div>
        <div className="hero-img">
          <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop" alt="Architecture" />
        </div>
      </section>

      <section className="stats">
        <div className="stats-row">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <h3 className="stat-number">{s.value}</h3>
              <p className="stat-label">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="services">
        <div className="section-title">
          <p>Our Services</p>
          <h2>Professional Features For Architects</h2>
        </div>
        <div className="services-list">
          {services.map((service) => (
            <div key={service.title} className="services-card">
              <div className="icon-bg">
                <svg viewBox="0 0 24 24"><path stroke="currentColor" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
              </div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="featured-designs">
        <div className="section-title">
          <p>Featured</p>
          <h2>Latest Designs</h2>
        </div>

        {loading && <p style={{ textAlign: "center", fontSize: "1.1rem", color: "#666" }}>Loading designs...</p>}

        {!loading && designs.length > 0 && (
          <>
            <div className="featured-row">
              {designs.slice(0, 6).map((design) => (
                <div key={design.id} className="featured-card">
                  <div className="featured-img-container">
                    <img
                      src={design.image}
                      alt={design.title}
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/400x300?text=Design+Image";
                      }}
                    />
                  </div>
                  <div className="featured-info">
                    <div className="design-category">{design.category?.charAt(0).toUpperCase() + design.category?.slice(1)}</div>
                    <h3>{design.title}</h3>
                    <p className="design-desc">{design.description?.substring(0, 80)}...</p>
                    <p className="design-price"><strong>MWK {design.price}</strong></p>
                    <p className="design-architect">by {design.architect_name}</p>
                    <Link to="/contact">
                      <button className="nav-btn">💬 Contact About This Design</button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: "40px" }}>
              <Link to="/designs">
                <button className="nav-btn" style={{ padding: "12px 40px", fontSize: "1rem" }}>
                  See More Designs →
                </button>
              </Link>
            </div>
          </>
        )}
      </section>

      <section className="testimonials">
        <div className="section-title">
          <p>Testimonials</p>
          <h2>What Professionals Say</h2>
        </div>
        <div className="testimonial-list">
          {testimonials.map((t) => (
            <div key={t.name} className="testimonial-card">
              <div className="testimonial-header">
                <div className="avatar">{t.name.charAt(0)}</div>
                <div>
                  <h4>{t.name}</h4>
                  <p>{t.role}</p>
                </div>
              </div>
              <p>\"{t.text}\"</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about">
        <div className="about-img">
          <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop" alt="Office" />
        </div>
        <div>
          <p className="about-highlight">About NapoleonPlans</p>
          <h2>A Professional Platform For Modern Construction Ideas</h2>
          <p>We connect architects, construction companies, and clients through a modern digital platform that makes it easier to discover, advertise, and purchase professional building plans.</p>
          <div className="about-stats">
            <div className="about-stat">
              <h3>875+</h3>
              <p>Designs Uploaded</p>
            </div>
            <div className="about-stat">
              <h3>210+</h3>
              <p>Professional Architects</p>
            </div>
          </div>
          <button className="nav-btn">Learn More</button>
        </div>
      </section>

      <section className="faq">
        <div className="section-title">
          <p>FAQ</p>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="faq-list">
          <details>
            <summary>How do I upload a building plan?</summary>
            <p>Contact us through the Contact page to discuss your designs. We'll guide you through the process of adding your architecture plans to our marketplace.</p>
          </details>
          <details>
            <summary>Is my data secure?</summary>
            <p>Yes! We use trusted payment processors and encrypted channels for all transactions and user data.</p>
          </details>
          <details>
            <summary>How are designs priced?</summary>
            <p>You set your own prices. We display in MWK and help you reach clients worldwide.</p>
          </details>
          <details>
            <summary>How do I get paid?</summary>
            <p>Payments are processed instantly to your account after each sale. Easy and transparent commission structure.</p>
          </details>
        </div>
      </section>

      <footer>
        <div className="footer-content">
          <div>
            <h2>NapoleonPlans</h2>
            <p>Modern architecture marketplace for buying, selling, and advertising premium building designs.</p>
            <div className="social-icons">
              <a href="https://facebook.com/napoleonplans" target="_blank" rel="noopener noreferrer" title="Facebook">
                <svg viewBox="0 0 24 24"><path fill="currentColor" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="https://twitter.com/napoleonplans" target="_blank" rel="noopener noreferrer" title="Twitter/X">
                <svg viewBox="0 0 24 24"><path fill="currentColor" d="M23.953 4.57a10 10 0 002.856-9.075a9.884 9.884 0 01-2.857.856c-1.361-1.45-3.288-2.356-5.391-2.356a5.393 5.393 0 00-5.393 5.393c0 .43.049.847.144 1.251a15.285 15.285 0 01-11.117-5.637a5.403 5.403 0 001.67 7.205a5.362 5.362 0 01-2.44-.674v.067a5.39 5.39 0 004.322 5.29a5.38 5.38 0 01-2.432.092a5.396 5.396 0 005.034 3.737a10.814 10.814 0 01-6.71 2.319c-.43 0-.855-.025-1.273-.075a15.288 15.288 0 008.3 2.431c9.964 0 15.382-8.252 15.382-15.378c0-.234-.006-.467-.018-.698a10.998 10.998 0 002.693-2.81z"/></svg>
              </a>
            </div>
          </div>
          <div>
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/designs">Designs</Link></li>
              <li><Link to="/marketplace">Marketplace</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3>Services</h3>
            <ul>
              <li><a href="#designs">Architecture Plans</a></li>
              <li><Link to="/contact">Get In Touch</Link></li>
              <li><Link to="/donate">Support Us</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="copyright">© 2026 NapoleonPlans. All rights reserved.</div>
        </div>
      </footer>
    </>
  );
}

/* ================= HOME PAGE ================= */
function Home() {
  return <HomeLayout />;
}

/* ================= DESIGNS PAGE ================= */
function Designs() {
  const defaultDesigns = [
    {
      id: 1,
      title: 'Modern Minimalist Villa',
      description: 'Contemporary villa design with clean lines and sustainable features.',
      category: 'residential',
      price: '45,000',
      architect_name: 'Alex Johnson',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop'
    },
    {
      id: 2,
      title: 'Commercial Office Complex',
      description: 'State-of-the-art office building with modern amenities and parking facilities.',
      category: 'commercial',
      price: '125,000',
      architect_name: 'Maria Chen',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop'
    },
    {
      id: 3,
      title: 'Eco-Friendly Resort Hotel',
      description: 'Sustainable resort design with beachfront views and eco-friendly materials.',
      category: 'hospitality',
      price: '200,000',
      architect_name: 'David Martinez',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1000&auto=format&fit=crop'
    },
    {
      id: 4,
      title: 'Industrial Warehouse Design',
      description: 'Modern warehouse facility with smart logistics system and loading docks.',
      category: 'industrial',
      price: '85,000',
      architect_name: 'Robert Lee',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1000&auto=format&fit=crop'
    },
    {
      id: 5,
      title: 'Healthcare Medical Center',
      description: 'Advanced medical facility with cutting-edge infrastructure and patient care areas.',
      category: 'healthcare',
      price: '150,000',
      architect_name: 'Sophie Brown',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1000&auto=format&fit=crop'
    },
    {
      id: 6,
      title: 'Educational Campus Design',
      description: 'Modern school campus with recreational facilities and smart classrooms.',
      category: 'educational',
      price: '95,000',
      architect_name: 'Emily Davis',
      image: 'https://images.unsplash.com/photo-1519452575417-564c1401ecc0?q=80&w=1000&auto=format&fit=crop'
    },
  ];

  const [designs, setDesigns] = React.useState(defaultDesigns);
  const [loading, setLoading] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [filterCategory, setFilterCategory] = React.useState("all");

  React.useEffect(() => {
    fetchDesigns();
  }, []);

  const fetchDesigns = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost/napoleonplans/api/get_designs.php");
      const data = await response.json();
      if (data.success && data.designs) {
        setDesigns(data.designs);
      } else {
        setDesigns(defaultDesigns);
      }
    } catch (err) {
      console.error("Error fetching designs:", err);
      setDesigns(defaultDesigns);
    } finally {
      setLoading(false);
    }
  };

  const filteredDesigns = designs.filter((design) => {
    const matchesSearch = design.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          design.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          design.architect_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || design.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div style={{ minHeight: "100vh", padding: "100px 40px", maxWidth: "1400px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: "40px" }}>Our Architecture Designs</h1>

      <div style={{ display: "flex", gap: "15px", marginBottom: "30px", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Search designs by title, description, or architect..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            flex: 1,
            minWidth: "250px",
            padding: "12px 15px",
            border: "2px solid #e9ecef",
            borderRadius: "8px",
            fontSize: "14px",
          }}
        />
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          style={{
            padding: "12px 15px",
            border: "2px solid #e9ecef",
            borderRadius: "8px",
            fontSize: "14px",
            cursor: "pointer",
          }}
        >
          <option value="all">All Categories</option>
          <option value="residential">Residential</option>
          <option value="commercial">Commercial</option>
          <option value="industrial">Industrial</option>
          <option value="hospitality">Hospitality</option>
          <option value="healthcare">Healthcare</option>
          <option value="educational">Educational</option>
        </select>
      </div>

      {loading && <p style={{ textAlign: "center", fontSize: "1.1rem", color: "#666" }}>Loading designs...</p>}

      {!loading && filteredDesigns.length === 0 && (
        <p style={{ textAlign: "center", fontSize: "1.1rem", color: "#999" }}>No designs found matching your search.</p>
      )}

      {!loading && filteredDesigns.length > 0 && (
        <div className="featured-row">
          {filteredDesigns.map((design) => (
            <div key={design.id} className="featured-card">
              <div className="featured-img-container">
                <img
                  src={design.image}
                  alt={design.title}
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/400x300?text=Design+Image";
                  }}
                />
              </div>
              <div className="featured-info">
                <div className="design-category">{design.category?.charAt(0).toUpperCase() + design.category?.slice(1)}</div>
                <h3>{design.title}</h3>
                <p className="design-desc">{design.description}</p>
                <p className="design-price"><strong>MWK {design.price}</strong></p>
                <p className="design-architect">by {design.architect_name}</p>
                <Link to="/contact">
                  <button className="nav-btn">💬 Contact About This Design</button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ================= MARKETPLACE PAGE ================= */
function Marketplace() {
  const defaultDesigns = [
    {
      id: 1,
      title: 'Modern Minimalist Villa',
      description: 'Contemporary villa design with clean lines and sustainable features.',
      category: 'residential',
      price: '45,000',
      architect_name: 'Alex Johnson',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop'
    },
    {
      id: 2,
      title: 'Commercial Office Complex',
      description: 'State-of-the-art office building with modern amenities.',
      category: 'commercial',
      price: '125,000',
      architect_name: 'Maria Chen',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop'
    },
    {
      id: 3,
      title: 'Eco-Friendly Resort Hotel',
      description: 'Sustainable resort design with beachfront views.',
      category: 'hospitality',
      price: '200,000',
      architect_name: 'David Martinez',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1000&auto=format&fit=crop'
    },
    {
      id: 4,
      title: 'Industrial Warehouse Design',
      description: 'Modern warehouse facility with smart logistics system.',
      category: 'industrial',
      price: '85,000',
      architect_name: 'Robert Lee',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1000&auto=format&fit=crop'
    },
  ];

  const [designs, setDesigns] = React.useState(defaultDesigns);
  const [loading, setLoading] = React.useState(false);
  const [sortBy, setSortBy] = React.useState("newest");

  React.useEffect(() => {
    fetchDesigns();
  }, []);

  const fetchDesigns = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost/napoleonplans/api/get_designs.php");
      const data = await response.json();
      if (data.success && data.designs) {
        setDesigns(data.designs);
      } else {
        setDesigns(defaultDesigns);
      }
    } catch (err) {
      console.error("Error fetching designs:", err);
      setDesigns(defaultDesigns);
    } finally {
      setLoading(false);
    }
  };

  const sortedDesigns = () => {
    const arr = [...designs];
    if (sortBy === "price-low") return arr.sort((a, b) => parseInt(a.price.replace(/,/g, '')) - parseInt(b.price.replace(/,/g, '')));
    if (sortBy === "price-high") return arr.sort((a, b) => parseInt(b.price.replace(/,/g, '')) - parseInt(a.price.replace(/,/g, '')));
    if (sortBy === "name") return arr.sort((a, b) => a.title.localeCompare(b.title));
    return arr;
  };

  return (
    <div style={{ minHeight: "100vh", padding: "100px 40px", maxWidth: "1400px", margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1>Available Architecture Designs</h1>
      </div>

      {loading && <p style={{ textAlign: "center", fontSize: "1.1rem", color: "#666" }}>Loading marketplace...</p>}

      {!loading && designs.length > 0 && (
        <div className="featured-row">
          {sortedDesigns().map((design) => (
            <div key={design.id} className="featured-card">
              <div className="featured-img-container">
                <img
                  src={design.image}
                  alt={design.title}
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/400x300?text=Design+Image";
                  }}
                />
              </div>
              <div className="featured-info">
                <div className="design-category">{design.category?.charAt(0).toUpperCase() + design.category?.slice(1)}</div>
                <h3>{design.title}</h3>
                <p className="design-desc">{design.description?.substring(0, 100)}...</p>
                <p className="design-price"><strong>MWK {design.price}</strong></p>
                <p className="design-architect">by {design.architect_name}</p>
                <Link to="/contact">
                  <button className="nav-btn">💬 Contact About This Design</button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ================= ADMIN PANEL LAYOUT ================= */
function AdminPanel({ onLogout }) {
  const [activeAdminTab, setActiveAdminTab] = React.useState("dashboard");
  const adminData = JSON.parse(localStorage.getItem("adminAuth")) || {};

  return (
    <div className="admin-layout">
      <AdminSidebar
        activeTab={activeAdminTab}
        setActiveTab={setActiveAdminTab}
        onLogout={onLogout}
        adminData={adminData}
      />
      <div className="admin-main">
        <AdminHeader onSidebarToggle={() => {}} />
        <div className="admin-body">
          {activeAdminTab === "dashboard" && <AdminDashboard />}
          {activeAdminTab === "designs" && <AdminManageDesigns />}
          {activeAdminTab === "upload" && <AdminUploadDesign />}
          {activeAdminTab === "inquiries" && <AdminInquiries />}
          {activeAdminTab === "visitors" && <AdminAnalytics />}
          {activeAdminTab === "users" && <AdminUsers />}
          {activeAdminTab === "settings" && <AdminSettings />}
        </div>
      </div>
    </div>
  );
}

/* ================= MAIN APP ================= */
export default function App() {
  const [navOpen, setNavOpen] = React.useState(false);
  const [showScroll, setShowScroll] = React.useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = React.useState(false);

  // Check authentication on mount
  React.useEffect(() => {
    const adminAuth = localStorage.getItem("adminAuth");
    setIsAdminAuthenticated(!!adminAuth);
  }, []);

  const checkScroll = () => {
    if (!showScroll && window.pageYOffset > 400) {
      setShowScroll(true);
    } else if (showScroll && window.pageYOffset <= 400) {
      setShowScroll(false);
    }
  };

  React.useEffect(() => {
    window.addEventListener("scroll", checkScroll);
    return () => window.removeEventListener("scroll", checkScroll);
  }, [showScroll]);

  const handleAdminLogout = () => {
    localStorage.removeItem("adminAuth");
    setIsAdminAuthenticated(false);
    window.location.href = "/";
  };

  // If admin is authenticated, show ONLY admin panel (no website)
  if (isAdminAuthenticated) {
    return <AdminPanel onLogout={handleAdminLogout} />;
  }

  // If not authenticated, show website with navbar and routes
  return (
    <Router>
      <div className="main-bg">
        {/* COOKIES CONSENT */}
        <CookieConsent />

        {/* NAVBAR */}
        <nav className={`navbar${navOpen ? " nav-mobile-open" : ""}`}>
          <Link to="/" style={{ textDecoration: "none" }}>
            <div className="logo-brand">
              <img src="/logo.png" alt="NapoleonPlans logo" className="logo-img" />
              NapoleonPlans
            </div>
          </Link>

          <button
            className="hamburger"
            onClick={() => setNavOpen(!navOpen)}
          >
            <span />
            <span />
            <span />
          </button>

          <ul className={`nav-links${navOpen ? " show" : ""}`}>
            <li onClick={() => setNavOpen(false)}>
              <Link to="/">Home</Link>
            </li>
            <li onClick={() => setNavOpen(false)}>
              <Link to="/designs">Designs</Link>
            </li>
            <li onClick={() => setNavOpen(false)}>
              <Link to="/marketplace">Marketplace</Link>
            </li>
            <li onClick={() => setNavOpen(false)}>
              <Link to="/contact">Contact</Link>
            </li>
            <li onClick={() => setNavOpen(false)}>
              <Link to="/donate">
                <button className="donate-btn">💝 Donate</button>
              </Link>
            </li>
            <li onClick={() => setNavOpen(false)}>
              <a href="http://localhost/napoleonplans/admin/login.php">
                <button className="admin-btn">🔐 Admin Login</button>
              </a>
            </li>
          </ul>
        </nav>

        {/* ROUTES - Only show when NOT authenticated */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/designs" element={<Designs />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/design/:id" element={<Design />} />
        </Routes>

        {/* SCROLL TO TOP BUTTON */}
        <button
          className={`scroll-to-top${showScroll ? " show" : ""}`}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <svg viewBox="0 0 24 24"><path stroke="currentColor" strokeWidth="2" d="M5 15l7-7 7 7" /></svg>
        </button>
      </div>
    </Router>
  );
}
