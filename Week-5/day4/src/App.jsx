import Student from "./Student";

function App() {
  return (
    <>
      <h1>Student List</h1>
      <Student name="Anu" age={21} />
      <Student name="Rahul" age={22} />
      <Student name="Meena" age={20} />
    </>
  );
}

export default App;
