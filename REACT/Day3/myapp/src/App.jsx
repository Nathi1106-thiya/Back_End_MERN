import Card from "./components/Card";


function App() {
  return (
    <div className="p-5 flex gap-5">

      <Card title="Student Details">
        <p>Name: Nathiya</p>
        <p>Course: React JS</p>
      </Card>

      <Card title="Class Timing">
        <p>12 PM to 2 PM</p>
      </Card>

    </div>
  );
}

export default App;
