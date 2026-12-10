
function Sidebar({ activePage, onNavigate, user, onProfile, onLogout }) {
  const menuItems = [
    { id: "dashboard", icon: "🏠", label: "Dashboard" },
    { id: "subscriptions", icon: "💳", label: "My Subscriptions" },
    { id: "analytics", icon: "📊", label: "Analytics" },
    { id: "budget", icon: "💰", label: "Budget Manager" },
    { id: "insights", icon: "🧠", label: "Smart Insights" }
  ];

  return (
    <>
      <style>{`
        .subtrack-sidebar {
          width: 250px;
          height: 100vh;
          position: fixed;
          top: 0;
          left: 0;
          background: #110e1e;
          border-right: 1px solid #302744;
          padding: 25px 16px;
          display: flex;
          flex-direction: column;
          z-index: 1000;
          overflow-y: auto;
          overflow-x: hidden;
          box-sizing: border-box;
        }

        .sidebar-logo {
          font-size: 25px;
          font-weight: 800;
          color: white;
          padding: 5px 12px 30px;
          flex-shrink: 0;
        }

        .sidebar-logo span { color: #a77afa; }

        .sidebar-section-title {
          color: #827895;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.5px;
          padding: 0 12px;
          margin: 10px 0 12px;
        }

        .sidebar-menu {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .sidebar-menu button {
          display: flex;
          align-items: center;
          gap: 13px;
          width: 100%;
          padding: 13px 14px;
          border: 0;
          border-radius: 10px;
          background: transparent;
          color: #aaa3bd;
          text-align: left;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }

        .sidebar-menu button:hover {
          background: #211c32;
          color: white;
        }

        .sidebar-menu button.active {
          background: linear-gradient(120deg, #7042bd, #8955e8);
          color: white;
        }

        .sidebar-icon {
          font-size: 17px;
          width: 22px;
          text-align: center;
          flex-shrink: 0;
        }

        .sidebar-bottom {
          margin-top: auto;
          border-top: 1px solid #302744;
          padding-top: 18px;
          flex-shrink: 0;
        }

        .sidebar-user {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px;
          margin-bottom: 10px;
          background: #211c32;
          border-radius: 11px;
          min-width: 0;
        }

        .sidebar-avatar {
          width: 38px;
          height: 38px;
          flex-shrink: 0;
          border-radius: 50%;
          object-fit: cover;
          background: #8955e8;
          display: grid;
          place-items: center;
          color: white;
          font-weight: 700;
        }

        .sidebar-user-info { min-width: 0; flex: 1; }

        .sidebar-user-info strong,
        .sidebar-user-info small {
          display: block;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .sidebar-user-info strong {
          color: white;
          font-size: 12px;
        }

        .sidebar-user-info small {
          color: #aaa3bd;
          font-size: 10px;
          margin-top: 4px;
        }

        .sidebar-bottom button {
          width: 100%;
          padding: 11px 13px;
          border: 0;
          border-radius: 9px;
          background: transparent;
          color: #c9c1d8;
          text-align: left;
          cursor: pointer;
          font-size: 12px;
          margin-top: 5px;
        }

        .sidebar-bottom button:hover {
          background: #302744;
          color: white;
        }

        .sidebar-bottom button.logout { color: #ff9aaa; }

        @media (max-width: 750px) {
          .subtrack-sidebar {
            width: 190px;
            height: 100vh;
            position: fixed;
            top: 0;
            left: 0;
            padding: 18px 10px;
            border-right: 1px solid #302744;
            border-bottom: 0;
          }

          .sidebar-logo {
            font-size: 22px;
            padding: 5px 8px 24px;
          }

          .sidebar-menu button {
            padding: 12px 9px;
            gap: 9px;
            font-size: 12px;
          }

          .sidebar-icon {
            width: 20px;
            font-size: 15px;
          }

          .sidebar-user { padding: 8px 6px; }
        }
      `}</style>

      <aside className="subtrack-sidebar">
        <div className="sidebar-logo">Sub<span>Track.</span></div>

        <div className="sidebar-section-title">MAIN MENU</div>

        <nav className="sidebar-menu">
          {menuItems.map(item => (
            <button
              key={item.id}
              className={activePage === item.id ? "active" : ""}
              onClick={() => onNavigate(item.id)}
            >
              <span className="sidebar-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            {user?.profileImage ? (
              <img src={user.profileImage} alt="Profile" className="sidebar-avatar" />
            ) : (
              <div className="sidebar-avatar">
                {(user?.name || "U").charAt(0).toUpperCase()}
              </div>
            )}

            <div className="sidebar-user-info">
              <strong>{user?.name || "User"}</strong>
              <small>{user?.email || ""}</small>
            </div>
          </div>

          <button onClick={onProfile}>👤 My Profile</button>
          <button className="logout" onClick={onLogout}>↪ Logout</button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
