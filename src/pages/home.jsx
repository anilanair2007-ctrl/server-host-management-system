import React, { useEffect, useState } from "react";
import { getServers } from "../services/api";
import axios from "axios";

function Home() {
  const [servers, setServers] = useState([]);

  useEffect(() => {
    fetchServers();
  }, []);

  const fetchServers = async () => {
    try {
      const response = await getServers();
      console.log(response.data);
      setServers(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>Server List</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Hostname</th>
            <th>IP Address</th>
            <th>OS</th>
            <th>CPU</th>
            <th>RAM</th>
            <th>Storage</th>
            <th>Status</th>
            <th>Assigned Client</th>
            <th>Uptime</th>
          </tr>
        </thead>

        <tbody>
          {servers.map((server) => (
            <tr key={server.id}>
              <td>{server.id}</td>
              <td>{server.hostname}</td>
              <td>{server.ip_address}</td>
              <td>{server.operating_system}</td>
              <td>{server.cpu}</td>
              <td>{server.ram}</td>
              <td>{server.storage}</td>
              <td>{server.status}</td>
              <td>{server.assigned_client}</td>
              <td>{server.uptime}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Home;
