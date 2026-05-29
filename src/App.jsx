import { useState } from "react";
import "./App.css";

import EmployeeCard from "./components/EmployeeCard/EmployeeCard";
import EmployeeModel from "./components/EmployeeModel/EmployeeModel";

function App() {
  const [employees, setEmployees] = useState([]);

  return (
    <>
      <header>
        <h1>Employee Dashboard</h1>
        <p>Employee Count: {employees.length}</p>
      </header>

      <EmployeeCard
        employees={employees}
        setEmployees={setEmployees}
      />

      <EmployeeModel employees={employees} />
    </>
  );
}

export default App;