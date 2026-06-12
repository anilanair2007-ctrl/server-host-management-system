import { useEffect, useState } from "react";
import { getServers } from "../services/api";

const getStatusStyle = (status = "") => {
  const value = status.toLowerCase();

  if (value === "inactive") return "bg-rose-500/10 text-rose-300 border-rose-500/30";
  if (value === "maintenance") return "bg-amber-500/10 text-amber-200 border-amber-500/30";

  return "bg-emerald-500/10 text-emerald-300 border-emerald-500/30";
};

export default function Servers() {
  const [servers, setServers] = useState([]);

  useEffect(() => {
    const fetchServers = async () => {
      try {
        const data = await getServers();
        const list = Array.isArray(data)
          ? data
          : Array.isArray(data?.results)
            ? data.results
            : [];

        setServers(list);
      } catch (error) {
        console.error("Failed to load servers:", error);
        setServers([]);
      }
    };

    fetchServers();
  }, []);

  const activeServers = servers.filter((server) => (server.status || "Active").toLowerCase() === "active").length;
  const maintenanceServers = servers.filter((server) => (server.status || "Active").toLowerCase() === "maintenance").length;

  return (
    <div className="p-6 bg-slate-900 min-h-screen text-white">
      <header className="mb-6">
        <p className="text-sm uppercase tracking-[0.25em] text-blue-300">Server Inventory</p>
        <h1 className="text-3xl font-bold mt-2">Managed Servers</h1>
        <p className="text-gray-300 mt-2">This page lists the real server records managed by this project and keeps the client assignment details visible.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <article className="bg-slate-800 rounded-xl border border-slate-700 p-5">
          <p className="text-gray-400 text-sm">Total Servers</p>
          <p className="text-3xl font-bold text-blue-300 mt-2">{servers.length}</p>
        </article>
        <article className="bg-slate-800 rounded-xl border border-slate-700 p-5">
          <p className="text-gray-400 text-sm">Active Servers</p>
          <p className="text-3xl font-bold text-emerald-300 mt-2">{activeServers}</p>
        </article>
        <article className="bg-slate-800 rounded-xl border border-slate-700 p-5">
          <p className="text-gray-400 text-sm">Maintenance</p>
          <p className="text-3xl font-bold text-amber-300 mt-2">{maintenanceServers}</p>
        </article>
      </div>

      <div className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-700/60 text-gray-200 text-xs uppercase tracking-[0.2em]">
              <th className="p-4">ID</th>
              <th className="p-4">Hostname</th>
              <th className="p-4">IP Address</th>
              <th className="p-4">Assigned Client</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {servers.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-6 text-center text-gray-300">No servers are available yet.</td>
              </tr>
            ) : (
              servers.map((server) => (
                <tr key={server.id} className="hover:bg-slate-700/30">
                  <td className="p-4 text-gray-200">{server.id}</td>
                  <td className="p-4 font-semibold text-white">{server.hostname || "Unnamed server"}</td>
                  <td className="p-4 text-gray-300">{server.ip_address || "0.0.0.0"}</td>
                  <td className="p-4 text-gray-300">{server.assigned_client || "Unassigned Client"}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${getStatusStyle(server.status)}`}>
                      {server.status || "Active"}
                    </span>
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

