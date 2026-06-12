import { useState, useEffect } from "react";
import axios from "axios";

function EditServer() {

  const [hostname, setHostname] = useState("Server-1");
  const [ip, setIp] = useState("192.168.1.1");
  const [status, setStatus] = useState("Active");

  const handleUpdate = (e) => {
    e.preventDefault();

    alert("Server Updated Successfully");

    console.log(hostname);
    console.log(ip);
    console.log(status);
  };

  return (
    <div>

      <h2>Edit Server</h2>

      <form onSubmit={handleUpdate}>

        <input
          type="text"
          placeholder="Hostname"
          value={hostname}
          onChange={(e) => setHostname(e.target.value)}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="IP Address"
          value={ip}
          onChange={(e) => setIp(e.target.value)}
        />

        <br />
        <br />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Active">Active</option>
          <option value="Down">Down</option>
          <option value="Maintenance">Maintenance</option>
        </select>

        <br />
        <br />

        <button type="submit">
          Update Server
        </button>

      </form>

    </div>
  );
}

export default EditServer;
