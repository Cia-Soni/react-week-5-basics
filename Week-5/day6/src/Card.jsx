function Card(props) {
  return (
    <div style={{ border: "1px solid gray", padding: "15px", width: "200px" }}>
      <img
        src="https://via.placeholder.com/150"
        alt="profile"
      />
      <h3>{props.name}</h3>
      <p>{props.role}</p>
    </div>
  );
}

export default Card;
