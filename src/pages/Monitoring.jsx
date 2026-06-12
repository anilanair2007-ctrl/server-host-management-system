import { useEffect, useState } from "react";
import { getServers } from "../services/api";

export default function Monitoring() {
  const [servers, setServers] = useState([]);

  useEffect(() => {
    const loadMonitoring = async () => {
      try {
        const data = await getServers();
        const list = Array.isArray(data)
          ? data
          : Array.isArray(data?.results)
            ? data.results
            : [];

        setServers(list);
      } catch (error) {
        console.error("Failed to load monitoring data:", error);
        setServers([]);
      }
    };

    loadMonitoring();
  }, []);

  const active = servers.filter((server) => (server.status || "Active").toLowerCase() === "active").length;
  const inactive = servers.filter((server) => (server.status || "Active").toLowerCase() === "inactive").length;
  const maintenance = servers.filter((server) => (server.status || "Active").toLowerCase() === "maintenance").length;
  const avgUptime = servers.length
    ? (servers.reduce((total, server) => total + (Number(server.uptime) || 0), 0) / servers.length).toFixed(2)
    : "0.00";

  return (
    <div className="p-6 bg-slate-900 min-h-screen text-white">
      <header className="mb-6">
        <p className="text-sm uppercase tracking-[0.25em] text-amber-300">Monitoring</p>
        <h1 className="text-3xl font-bold mt-2">Server Health & Maintenance Monitoring</h1>
        <p className="text-gray-300 mt-2">This page uses the live server inventory to show availability, maintenance activity, and uptime trends for the hosting project.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <article className="bg-slate-800 rounded-xl border border-slate-700 p-5"><p className="text-gray-400 text-sm">Total Servers</p><p className="text-3xl font-bold text-blue-300 mt-2">{servers.length}</p></article>
        <article className="bg-slate-800 rounded-xl border border-slate-700 p-5"><p className="text-gray-400 text-sm">Active</p><p className="text-3xl font-bold text-emerald-300 mt-2">{active}</p></article>
        <article className="bg-slate-800 rounded-xl border border-slate-700 p-5"><p className="text-gray-400 text-sm">Inactive</p><p className="text-3xl font-bold text-rose-300 mt-2">{inactive}</p></article>
        <article className="bg-slate-800 rounded-xl border border-slate-700 p-5"><p className="text-gray-400 text-sm">Avg Uptime</p><p className="text-3xl font-bold text-amber-300 mt-2">{avgUptime}%</p></article>
      </div>

      <div className="bg-slate-800 rounded-xl border border-slate-700 p-5">
        <h2 className="text-xl font-semibold mb-4">Live Server Status</h2>
        <div className="space-y-3">
          {servers.length === 0 ? (
            <p className="text-gray-300">No monitoring data available yet.</p>
          ) : (
            servers.map((server) => (
              <article key={server.id} className="rounded-xl border border-slate-700 bg-slate-900/80 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{server.hostname || "Unnamed server"}</h3>
                    <p className="text-sm text-gray-300">{server.ip_address || "0.0.0.0"} • Client: {server.assigned_client || "Unassigned Client"}</p>
                  </div>
                  <span className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.2em] text-gray-200">{server.status || "Active"}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-300">
                  <span>Uptime: {Number(server.uptime) || 0}%</span>
                  <span>Maintenance: {server.maintenance_description || "No maintenance scheduled"}</span>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

