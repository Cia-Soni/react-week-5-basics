function Profile(props) {
  return (
    <div style={{ border: "1px solid black", padding: "10px" }}>
      <h2>Name: {props.name}</h2>
      <p>Calculation: {2 + 2}</p>
    </div>
  );
}

export default Profile;
