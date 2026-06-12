import { useEffect, useState } from "react";
import { getServers } from "../services/api";

export default function Clients() {
  const [servers, setServers] = useState([]);

  useEffect(() => {
    const loadServers = async () => {
      try {
        const data = await getServers();
        const list = Array.isArray(data)
          ? data
          : Array.isArray(data?.results)
            ? data.results
            : [];

        setServers(list);
      } catch (error) {
        console.error("Failed to load clients overview:", error);
        setServers([]);
      }
    };

    loadServers();
  }, []);

  const clientMap = servers.reduce((acc, server) => {
    const clientName = server.assigned_client || "Unassigned Client";
    if (!acc[clientName]) {
      acc[clientName] = { count: 0, active: 0, maintenance: 0 };
    }

    acc[clientName].count += 1;
    if ((server.status || "Active").toLowerCase() === "active") acc[clientName].active += 1;
    if ((server.status || "Active").toLowerCase() === "maintenance") acc[clientName].maintenance += 1;

    return acc;
  }, {});

  return (
    <div className="p-6 bg-slate-900 min-h-screen text-white">
      <header className="mb-6">
        <p className="text-sm uppercase tracking-[0.25em] text-emerald-300">Client Overview</p>
        <h1 className="text-3xl font-bold mt-2">Clients & Assigned Servers</h1>
        <p className="text-gray-300 mt-2">This view groups server records by client assignment so the page matches the server hosting project.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <article className="bg-slate-800 rounded-xl border border-slate-700 p-5">
          <p className="text-gray-400 text-sm">Registered Client Groups</p>
          <p className="text-3xl font-bold text-emerald-300 mt-2">{Object.keys(clientMap).length}</p>
        </article>
        <article className="bg-slate-800 rounded-xl border border-slate-700 p-5">
          <p className="text-gray-400 text-sm">Servers Under Management</p>
          <p className="text-3xl font-bold text-blue-300 mt-2">{servers.length}</p>
        </article>
        <article className="bg-slate-800 rounded-xl border border-slate-700 p-5">
          <p className="text-gray-400 text-sm">Active Assignments</p>
          <p className="text-3xl font-bold text-amber-300 mt-2">{servers.filter((server) => (server.status || "Active").toLowerCase() === "active").length}</p>
        </article>
      </div>

      <div className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-700/60 text-gray-200 text-xs uppercase tracking-[0.2em]">
              <th className="p-4">Client</th>
              <th className="p-4">Servers</th>
              <th className="p-4">Active</th>
              <th className="p-4">Maintenance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {Object.entries(clientMap).length === 0 ? (
              <tr>
                <td colSpan="4" className="p-6 text-center text-gray-300">No client assignments are available yet.</td>
              </tr>
            ) : (
              Object.entries(clientMap).map(([clientName, stats]) => (
                <tr key={clientName} className="hover:bg-slate-700/30">
                  <td className="p-4 font-semibold text-white">{clientName}</td>
                  <td className="p-4 text-gray-200">{stats.count}</td>
                  <td className="p-4 text-emerald-300">{stats.active}</td>
                  <td className="p-4 text-amber-200">{stats.maintenance}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
