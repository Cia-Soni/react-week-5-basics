function App() {
  const name = "Cia";
  const age = 21;

  return (
    <>
      <h1 className="title">DAY 2 – JSX Basics</h1>
      <h2>Name: {name}</h2>
      <h2>Age: {age}</h2>
      <h2>Next Year Age: {age + 1}</h2>
    </>
  );
}

export default App;
