export default function Dashboard({ servers = [], loading = false, error = "" }) {
  const totalServers = servers.length;
  const activeServers = servers.filter((server) => (server.status || "Active").toLowerCase() === "active").length;
  const clientGroups = new Set(servers.map((server) => server.assigned_client || "Unassigned Client")).size;
  const avgUptime = totalServers
    ? (servers.reduce((total, server) => total + (Number(server.uptime) || 0), 0) / totalServers).toFixed(2)
    : "0.00";

  return (
    <div className="p-6 bg-slate-900 min-h-screen text-white">
      <header className="mb-6">
        <p className="text-sm uppercase tracking-[0.25em] text-blue-300">Overview</p>
        <h1 className="text-3xl font-bold mt-2">Dashboard Overview</h1>
        <p className="text-gray-300 mt-2">This dashboard now reflects the actual server hosting data managed by the project.</p>
      </header>

      {loading ? <p className="text-slate-200 mb-4">Loading server data...</p> : null}
      {error ? <p className="text-rose-300 mb-4">{error}</p> : null}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <article className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <h3 className="text-gray-400 text-sm font-medium">Total Servers</h3>
          <p className="text-4xl font-bold mt-2 text-blue-300">{totalServers}</p>
        </article>
        <article className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <h3 className="text-gray-400 text-sm font-medium">Client Groups</h3>
          <p className="text-4xl font-bold mt-2 text-emerald-300">{clientGroups}</p>
        </article>
        <article className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <h3 className="text-gray-400 text-sm font-medium">Average Uptime</h3>
          <p className="text-4xl font-bold mt-2 text-amber-300">{avgUptime}%</p>
        </article>
      </div>

      <article className="mt-6 bg-slate-800 rounded-xl border border-slate-700 p-6">
        <h2 className="text-xl font-semibold mb-2">Project Status</h2>
        <p className="text-gray-300">{activeServers} servers are currently active, and the pages now show data from the real backend instead of placeholder text.</p>
      </article>
    </div>
  );
}

