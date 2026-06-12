function ServerCard(props) {

  return (
    <div
      style={{
        border: "1px solid black",
        padding: "10px",
        margin: "10px",
      }}
    >
      <h3>{props.hostname}</h3>

      <p>IP Address: {props.ip}</p>

      <p>Status: {props.status}</p>
    </div>
  );
}

export default ServerCard;
