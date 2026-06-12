import { useEffect, useState } from "react";
import { getServers, deleteServer } from "./services/api";
import AddServer from "./pages/AddServer";
import Navbar from "./components/navbar";
import DashboardPage from "./pages/Dashboard";
import ServersPage from "./pages/Servers";
import ClientsPage from "./pages/Clients";
import MonitoringPage from "./pages/Monitoring";
import "./App.css";

function App() {
  const [servers, setServers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activePage, setActivePage] = useState("Dashboard");

  const fetchServers = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getServers();
      const list = Array.isArray(data)
        ? data
        : Array.isArray(data?.results)
          ? data.results
          : [];

      setServers(list);
    } catch (err) {
      console.error("Backend connection failed:", err);
      setError("Unable to load servers. Please check the backend connection.");
      setServers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServers();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this server?");

    if (!confirmDelete) return;

    try {
      await deleteServer(id);
      await fetchServers();
    } catch (err) {
      console.error("Delete failed:", err);
      setError("Failed to delete the server. Please try again.");
    }
  };

  const getStatusStyle = (status = "") => {
    const normalized = status.toLowerCase();

    if (normalized === "inactive") return { background: "#fee2e2", color: "#991b1b" };
    if (normalized === "maintenance") return { background: "#fef3c7", color: "#92400e" };

    return { background: "#dcfce7", color: "#166534" };
  };

  const renderPage = () => {
    switch (activePage) {
      case "Servers":
        return <ServersPage />;
      case "Clients":
        return <ClientsPage />;
      case "Monitoring":
        return <MonitoringPage />;
      default:
        return (
          <>
            <DashboardPage servers={servers} loading={loading} error={error} />

            <AddServer onServerAdded={fetchServers} />

            <section style={{ marginTop: "30px" }}>
              {loading ? <p style={{ color: "#cbd5e1" }}>Loading servers...</p> : null}
              {error ? <p style={{ color: "#fca5a5" }}>{error}</p> : null}

              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  backgroundColor: "#0f172a",
                  border: "1px solid #1e293b",
                }}
              >
                <thead>
                  <tr style={{ backgroundColor: "#e2e8f0", color: "#0f172a" }}>
                    <th style={{ padding: "10px", textAlign: "left" }}>ID</th>
                    <th style={{ padding: "10px", textAlign: "left" }}>HOSTNAME</th>
                    <th style={{ padding: "10px", textAlign: "left" }}>IP ADDRESS</th>
                    <th style={{ padding: "10px", textAlign: "left" }}>STATUS</th>
                    <th style={{ padding: "10px", textAlign: "left" }}>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {servers.length === 0 ? (
                    <tr>
                      <td
                        colSpan="5"
                        style={{ textAlign: "center", padding: "20px", color: "#cbd5e1" }}
                      >
                        No servers found.
                      </td>
                    </tr>
                  ) : (
                    servers.map((server) => (
                      <tr key={server.id} style={{ borderTop: "1px solid #1e293b" }}>
                        <td style={{ padding: "10px" }}>{server.id}</td>
                        <td style={{ padding: "10px" }}>{server.hostname}</td>
                        <td style={{ padding: "10px" }}>{server.ip_address}</td>
                        <td style={{ padding: "10px" }}>
                          <span
                            style={{
                              display: "inline-block",
                              padding: "4px 8px",
                              borderRadius: "999px",
                              fontSize: "0.9rem",
                              fontWeight: 600,
                              ...getStatusStyle(server.status),
                            }}
                          >
                            {server.status || "Active"}
                          </span>
                        </td>
                        <td style={{ padding: "10px" }}>
                          <button
                            onClick={() => handleDelete(server.id)}
                            style={{
                              backgroundColor: "#ef4444",
                              color: "white",
                              border: "none",
                              padding: "6px 12px",
                              cursor: "pointer",
                              borderRadius: "4px",
                              fontWeight: 600,
                            }}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </section>
          </>
        );
    }
  };

  return (
    <div
      className="dashboard-container"
      style={{
        padding: "20px",
        fontFamily: "sans-serif",
        background: "#020617",
        minHeight: "100vh",
        color: "#e5eefb",
      }}
    >
      <Navbar activePage={activePage} onNavigate={setActivePage} />
      {renderPage()}
    </div>
  );
}

export default App;
