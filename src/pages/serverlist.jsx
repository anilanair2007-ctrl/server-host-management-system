function ServerList() {
  const servers = [
    {
      id: 1,
      hostname: "Server-1",
      ip: "192.168.1.1",
      status: "Active",
    },
    {
      id: 2,
      hostname: "Server-2",
      ip: "192.168.1.2",
      status: "Down",
    },
  ];

  return (
    <div>
      <h2>Server List</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Hostname</th>
            <th>IP Address</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {servers.map((server) => (
            <tr key={server.id}>
              <td>{server.id}</td>
              <td>{server.hostname}</td>
              <td>{server.ip}</td>
              <td>{server.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ServerList;