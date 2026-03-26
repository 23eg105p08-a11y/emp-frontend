import AddEmp from "./components/AddEmp";
import EmployeeList from "./components/EmployeeList";
import "./App.css";

function App() {
  return (
    <div>
      <h1>Employee Management System</h1>

      <AddEmp />

      <EmployeeList />

    </div>
  );
}

export default App;