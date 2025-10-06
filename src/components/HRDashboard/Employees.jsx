import { Search, Filter, UserPlus, MoreHorizontal } from "lucide-react"

const employees = [
  { id: 1, name: "John Smith", role: "Software Developer", department: "Engineering", salary: 75000, status: "Active" },
  { id: 2, name: "Emily Davis", role: "UX Designer", department: "Design", salary: 68000, status: "Active" },
  { id: 3, name: "Michael Brown", role: "Product Manager", department: "Product", salary: 85000, status: "Active" },
]

const Employees = () => (
  <div className="employees">
    <div className="employee-actions">
      <div className="search-container">
        <Search className="search-icon" />
        <input type="text" placeholder="Search employees..." className="search-input" />
      </div>
      <button className="btn">
        <Filter className="icon-small" /> Filter
      </button>
      <button className="btn primary">
        <UserPlus className="icon-small" /> Add Employee
      </button>
    </div>

    <div className="card">
      <div className="card-header">
        <h3>Employee Directory</h3>
        <p>Manage your organization's workforce</p>
      </div>
      <div className="list">
        {employees.map(emp => (
          <div key={emp.id} className="list-item bordered">
            <div className="flex-left">
              <div className="avatar">{emp.name.split(" ").map(n => n[0]).join("")}</div>
              <div>
                <p className="name">{emp.name}</p>
                <p className="role">{emp.role} • {emp.department}</p>
              </div>
            </div>
            <div className="flex-right">
              <div className="salary">
                <p>${emp.salary.toLocaleString()}</p>
                <span className={`status ${emp.status.toLowerCase()}`}>{emp.status}</span>
              </div>
              <button className="btn-icon">
                <MoreHorizontal className="icon-small" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
)

export default Employees
