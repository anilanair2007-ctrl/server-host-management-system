import React, { useState } from "react";
import { addServer } from "../services/api";

function AddServer({ onServerAdded }) {
  const [formData, setFormData] = useState({
    hostname: "",
    ip_address: "",
    status: "Active",
  });
  const [message, setMessage] = useState("");

  const isValidIPv4 = (value) => {
    const ipv4Pattern = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
    return ipv4Pattern.test(value.trim());
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setMessage("");
      const hostname = formData.hostname.trim();
      const ipAddress = formData.ip_address.trim();

      if (!hostname) {
        setMessage("Please enter a server hostname.");
        return;
      }

      if (!isValidIPv4(ipAddress)) {
        setMessage("Please enter a valid IPv4 address, for example 10.0.0.10.");
        return;
      }

      const payload = {
        hostname,
        ip_address: ipAddress,
        status: formData.status,
      };

      console.log("Submitting new server:", payload);
      await addServer(payload);

      setFormData({ hostname: "", ip_address: "", status: "Active" });
      setMessage("Server added successfully.");

      if (onServerAdded) {
        await onServerAdded();
      }
    } catch (error) {
      console.error("Failed to add server:", error);
      setMessage("Unable to add server. Check the server name, IP address, and status.");
    }
  };

  return (
    <section className="form-card">
      <h2>Add New Server</h2>
      {message ? <p style={{ color: "#bfdbfe", marginBottom: "10px" }}>{message}</p> : null}

      <form onSubmit={handleSubmit}>

        <div className="form-group-row">

          <input
            type="text"
            name="hostname"
            value={formData.hostname}
            onChange={handleChange}
            placeholder="Hostname"
            required
          />

          <input
            type="text"
            name="ip_address"
            value={formData.ip_address}
            onChange={handleChange}
            placeholder="IP Address"
            required
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            style={{ padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1" }}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Maintenance">Maintenance</option>
          </select>

        </div>


        <button
          type="submit"
          style={{
            backgroundColor: "#0066cc",
            color: "white",
            padding: "8px 14px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            marginTop: "10px",
            fontSize: "0.95rem",
            fontWeight: 600,
            width: "fit-content",
          }}
        >
          Add Server
        </button>

      </form>
    </section>
  );
}

export default AddServer;
