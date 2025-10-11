// import { Search, Filter, UserPlus, MoreHorizontal } from "lucide-react"

// const employees = [
//   { id: 1, name: "John Smith", role: "Software Developer", department: "Engineering", salary: 75000, status: "Active" },
//   { id: 2, name: "Emily Davis", role: "UX Designer", department: "Design", salary: 68000, status: "Active" },
//   { id: 3, name: "Michael Brown", role: "Product Manager", department: "Product", salary: 85000, status: "Active" },
// ]

// const Employees = () => (
//   <div className="employees">
//     <div className="employee-actions">
//       <div className="search-container">
//         <Search className="search-icon" />
//         <input type="text" placeholder="Search employees..." className="search-input" />
//       </div>
//       <button className="btn">
//         <Filter className="icon-small" /> Filter
//       </button>
//       <button className="btn primary">
//         <UserPlus className="icon-small" /> Add Employee
//       </button>
//     </div>

//     <div className="card">
//       <div className="card-header">
//         <h3>Employee Directory</h3>
//         <p>Manage your organization's workforce</p>
//       </div>
//       <div className="list">
//         {employees.map(emp => (
//           <div key={emp.id} className="list-item bordered">
//             <div className="flex-left">
//               <div className="avatar">{emp.name.split(" ").map(n => n[0]).join("")}</div>
//               <div>
//                 <p className="name">{emp.name}</p>
//                 <p className="role">{emp.role} • {emp.department}</p>
//               </div>
//             </div>
//             <div className="flex-right">
//               <div className="salary">
//                 <p>${emp.salary.toLocaleString()}</p>
//                 <span className={`status ${emp.status.toLowerCase()}`}>{emp.status}</span>
//               </div>
//               <button className="btn-icon">
//                 <MoreHorizontal className="icon-small" />
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   </div>
// )

// export default Employees

import { useState } from "react";
import { Search, Filter, UserPlus, MoreHorizontal, X } from "lucide-react";

const Employees = () => {
  const [employees, setEmployees] = useState([
    { id: 1, name: "John Smith", role: "Software Developer", department: "Engineering", salary: 75000, status: "Active" },
    { id: 2, name: "Emily Davis", role: "UX Designer", department: "Design", salary: 68000, status: "Active" },
    { id: 3, name: "Michael Brown", role: "Product Manager", department: "Product", salary: 85000, status: "Active" },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newEmployee, setNewEmployee] = useState({
    name: "",
    role: "",
    department: "",
    salary: "",
    status: "Active",
  });

  const handleAddEmployee = (e) => {
    e.preventDefault();
    if (!newEmployee.name || !newEmployee.role || !newEmployee.department || !newEmployee.salary) return;

    const employee = {
      ...newEmployee,
      id: employees.length + 1,
      salary: parseFloat(newEmployee.salary),
    };

    setEmployees([...employees, employee]);
    setNewEmployee({ name: "", role: "", department: "", salary: "", status: "Active" });
    setShowForm(false);
  };

  return (
    <div className="employees p-6 max-w-4xl mx-auto">
      {/* Top actions */}
      <div className="employee-actions flex justify-between items-center mb-6 gap-2">
        <div className="search-container flex items-center border rounded-lg px-2">
          <Search className="search-icon w-4 h-4 mr-2 text-gray-500" />
          <input type="text" placeholder="Search employees..." className="search-input border-none outline-none py-2 w-48" />
        </div>
        <div className="flex gap-2">
          <button className="btn flex items-center gap-1 border px-3 py-2 rounded-md hover:bg-gray-100">
            <Filter className="icon-small w-4 h-4" /> Filter
          </button>
          <button
            className="btn primary flex items-center gap-1 bg-blue-600 text-white px-3 py-2 rounded-md hover:bg-blue-700"
            onClick={() => setShowForm(!showForm)}
          >
            <UserPlus className="icon-small w-4 h-4" /> Add Employee
          </button>
        </div>
      </div>

      {/* Add Employee Form */}
      {showForm && (
        <div className="card p-4 border rounded-xl mb-6 shadow-sm bg-gray-50 relative">
          <button onClick={() => setShowForm(false)} className="absolute top-2 right-2 text-gray-500 hover:text-black">
            <X className="w-4 h-4" />
          </button>
          <h3 className="text-lg font-semibold mb-4">Add New Employee</h3>
          <form onSubmit={handleAddEmployee} className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Full Name"
              className="border p-2 rounded-md"
              value={newEmployee.name}
              onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })}
            />
            <input
              type="text"
              placeholder="Role"
              className="border p-2 rounded-md"
              value={newEmployee.role}
              onChange={(e) => setNewEmployee({ ...newEmployee, role: e.target.value })}
            />
            <input
              type="text"
              placeholder="Department"
              className="border p-2 rounded-md"
              value={newEmployee.department}
              onChange={(e) => setNewEmployee({ ...newEmployee, department: e.target.value })}
            />
            <input
              type="number"
              placeholder="Salary"
              className="border p-2 rounded-md"
              value={newEmployee.salary}
              onChange={(e) => setNewEmployee({ ...newEmployee, salary: e.target.value })}
            />
            <select
              className="border p-2 rounded-md col-span-2"
              value={newEmployee.status}
              onChange={(e) => setNewEmployee({ ...newEmployee, status: e.target.value })}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            <button
              type="submit"
              className="col-span-2 bg-green-600 text-white py-2 rounded-md hover:bg-green-700"
            >
              Save Employee
            </button>
          </form>
        </div>
      )}

      {/* Employee List */}
      <div className="card border rounded-xl shadow-sm">
        <div className="card-header p-4 border-b">
          <h3 className="text-lg font-semibold">Employee Directory</h3>
          <p className="text-gray-500 text-sm">Manage your organization's workforce</p>
        </div>
        <div className="list divide-y">
          {employees.map((emp) => (
            <div key={emp.id} className="list-item flex justify-between items-center p-4 hover:bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="avatar w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-semibold text-blue-700">
                  {emp.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="name font-medium">{emp.name}</p>
                  <p className="role text-sm text-gray-500">
                    {emp.role} • {emp.department}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold">${emp.salary.toLocaleString()}</p>
                <span
                  className={`status text-sm px-2 py-1 rounded-md ${
                    emp.status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}
                >
                  {emp.status}
                </span>
              </div>
              <button className="btn-icon ml-3 text-gray-500 hover:text-black">
                <MoreHorizontal className="icon-small w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Employees;
