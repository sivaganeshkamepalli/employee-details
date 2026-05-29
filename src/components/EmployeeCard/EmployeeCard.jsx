import { useState } from "react";

function EmployeeCard({ employees, setEmployees }) {
  const [employeeId, setEmployeeId] = useState("");
  const [employeeName, setEmployeeName] = useState("");
  const [employeeRole, setEmployeeRole] = useState("");
  const [employeeDepartment, setEmployeeDepartment] = useState("");

  const addEmployee = () => {
    if (
      !employeeId ||
      !employeeName ||
      !employeeRole ||
      !employeeDepartment
    ) {
      alert("Please fill all fields");
      return;
    }

    const newEmployee = {
      id: employeeId,
      name: employeeName,
      role: employeeRole,
      department: employeeDepartment,
    };

    setEmployees([...employees, newEmployee]);

    setEmployeeId("");
    setEmployeeName("");
    setEmployeeRole("");
    setEmployeeDepartment("");
  };

  return (
    <div className="employee-form">
      <input
        type="text"
        placeholder="Enter Employee ID"
        value={employeeId}
        onChange={(e) => setEmployeeId(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter Employee Name"
        value={employeeName}
        onChange={(e) => setEmployeeName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter Employee Role"
        value={employeeRole}
        onChange={(e) => setEmployeeRole(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter Employee Department"
        value={employeeDepartment}
        onChange={(e) => setEmployeeDepartment(e.target.value)}
      />

      <button onClick={addEmployee}>Add Employee</button>
    </div>
  );
}

export default EmployeeCard;