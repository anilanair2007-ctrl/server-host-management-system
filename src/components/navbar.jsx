import { useState } from "react";

function Navbar({ activePage = "Dashboard", onNavigate }) {
  const [hovered, setHovered] = useState(null);

  const navItems = ["Dashboard", "Servers", "Clients", "Monitoring"];

  return (
    <nav
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #111827 100%)",
        color: "#e5eefb",
        borderRadius: "18px",
        padding: "14px 18px",
        boxShadow: "0 10px 25px rgba(15, 23, 42, 0.45)",
        border: "1px solid rgba(148, 163, 184, 0.15)",
        marginBottom: "24px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "10px",
              background: "linear-gradient(135deg, #2563eb, #38bdf8)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20px",
              boxShadow: "0 6px 16px rgba(37, 99, 235, 0.35)",
            }}
          >
            💻
          </div>
          <div>
            <div style={{ fontSize: "16px", fontWeight: "700", letterSpacing: "0.4px" }}>
              Server Hosting Management
            </div>
            <div style={{ fontSize: "12px", color: "#cbd5e1" }}>
              Cloud dashboard overview
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {navItems.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => onNavigate?.(item)}
              onMouseEnter={() => setHovered(item)}
              onMouseLeave={() => setHovered(null)}
              style={{
                border: "none",
                cursor: "pointer",
                color: activePage === item || hovered === item ? "#ffffff" : "#cbd5e1",
                backgroundColor: activePage === item ? "rgba(59, 130, 246, 0.18)" : hovered === item ? "rgba(59, 130, 246, 0.12)" : "transparent",
                padding: "8px 12px",
                borderRadius: "10px",
                fontSize: "14px",
                fontWeight: "600",
                transition: "all 0.2s ease",
              }}
            >
              {item}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onNavigate?.("Dashboard")}
          style={{
            background: "linear-gradient(135deg, #2563eb, #3b82f6)",
            color: "#ffffff",
            border: "none",
            borderRadius: "8px",
            padding: "8px 12px",
            fontWeight: "700",
            fontSize: "12px",
            cursor: "pointer",
            boxShadow: "0 6px 14px rgba(37, 99, 235, 0.25)",
          }}
        >
          + Add
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
