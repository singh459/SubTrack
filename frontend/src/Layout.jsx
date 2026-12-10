
import Sidebar from "./Sidebar";

function Layout({
  activePage,
  onNavigate,
  user,
  onProfile,
  onLogout,
  children,
  notificationBell
}) {
  const pageTitles = {
    dashboard: "Dashboard",
    subscriptions: "My Subscriptions",
    analytics: "Analytics",
    budget: "Budget Manager",
    insights: "Smart Insights",
    profile: "Profile & Settings"
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        .subtrack-layout {
          display: flex;
          min-height: 100vh;
          width: 100%;
          overflow-x: hidden;
          background: #0b0a16;
        }

        .subtrack-main {
          flex: 1;
          min-width: 0;
          margin-left: 250px;
          width: calc(100% - 250px);
        }

        .subtrack-topbar {
          min-height: 85px;
          padding: 18px 35px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          border-bottom: 1px solid #302744;
          background: #110e1e;
          position: sticky;
          top: 0;
          z-index: 50;
        }

        .subtrack-topbar h1 {
          color: white;
          font-size: 25px;
          margin: 0;
        }

        .subtrack-page-content {
          padding: 30px 35px;
          width: 100%;
          max-width: 1600px;
          margin: auto;
          min-width: 0;
        }

        @media (max-width: 1024px) {
          .subtrack-page-content {
            padding: 25px 20px;
          }

          .subtrack-topbar {
            padding: 16px 20px;
          }
        }

        @media (max-width: 750px) {
          .subtrack-layout {
            display: flex;
            flex-direction: row;
            align-items: stretch;
          }

          .subtrack-main {
            margin-left: 190px;
            width: calc(100% - 190px);
            flex: 1;
            min-width: 0;
          }

          .subtrack-topbar {
            min-height: 70px;
            padding: 14px 12px;
          }

          .subtrack-topbar h1 {
            font-size: 19px;
          }

          .subtrack-page-content {
            padding: 18px 12px;
          }
        }

        @media (max-width: 400px) {
          .subtrack-topbar {
            padding: 12px 8px;
          }

          .subtrack-topbar h1 {
            font-size: 17px;
          }

          .subtrack-page-content {
            padding: 14px 8px;
          }
        }
      `}</style>

      <div className="subtrack-layout">
        <Sidebar
          activePage={activePage}
          onNavigate={onNavigate}
          user={user}
          onProfile={onProfile}
          onLogout={onLogout}
        />

        <main className="subtrack-main">
          <header className="subtrack-topbar">
            <h1>{pageTitles[activePage] || "SubTrack"}</h1>
            {notificationBell}
          </header>

          <div className="subtrack-page-content">
            {children}
          </div>
        </main>
      </div>
    </>
  );
}

export default Layout;
