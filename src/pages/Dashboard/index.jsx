import React, { useEffect, useState } from "react";
import {
  getEmployeesApi,
  deleteEmployeeApi,
  updateEmployeeApi,
  addEmployeeApi,
} from "../../api/employeeApi";
import "./styles.css";
import EmployeeForm from "../../components/EmployeeForm";
import {
  FaPlus,
  FaSignOutAlt,
  FaSearch,
  FaEdit,
  FaTrash,
  FaPrint,
} from "react-icons/fa";
import ConfirmPopup from "../../components/ConfirmPopup";

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);
  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showDelete, setShowDelete] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [showLogout, setShowLogout] = useState(false);

  const fetchEmployees = async () => {
    const res = await getEmployeesApi();
    setEmployees(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const filteredEmployees = employees.filter((emp) => {
    return (
      emp.name.toLowerCase().includes(search.toLowerCase()) &&
      (genderFilter ? emp.gender === genderFilter : true) &&
      (statusFilter
        ? statusFilter === "active"
          ? emp.active
          : !emp.active
        : true)
    );
  });

  const total = employees.length;
  const active = employees.filter((e) => e.active).length;
  const inactive = total - active;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h2>Employee Dashboard</h2>
          <p className="subtitle">Manage all employees in one place</p>
        </div>

        <div className="header-actions">
          <button className="add-btn" onClick={() => setShowForm(true)}>
            <FaPlus /> Add Employee
          </button>

          <button className="logout-btn" onClick={() => setShowLogout(true)}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>

      <div className="summary-cards">
        <div className="card">
          <h3>Total</h3>
          <p>{total}</p>
        </div>
        <div className="card">
          <h3>Active</h3>
          <p>{active}</p>
        </div>
        <div className="card">
          <h3>Inactive</h3>
          <p>{inactive}</p>
        </div>
      </div>

      <div className="toolbar">
        <div className="search-box">
          <FaSearch />
          <input
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select onChange={(e) => setGenderFilter(e.target.value)}>
          <option value="">Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <select onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <div className="table-section">
        <h3>Employee List</h3>

        {loading ? (
          <p className="empty">Loading...</p>
        ) : filteredEmployees.length === 0 ? (
          <p className="empty">No employees found</p>
        ) : (
          <table className="employee-table">
            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Profile Image</th>
                <th>Full Name</th>
                <th>Gender</th>
                <th>DOB</th>
                <th>State</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>
                    <img src={emp.image} className="avatar" />
                  </td>
                  <td>{emp.name}</td>
                  <td>{emp.gender}</td>
                  <td>{emp.dob}</td>
                  <td>{emp.state}</td>
                  <td>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={emp.active}
                        onChange={() =>
                          updateEmployeeApi(emp.id, {
                            ...emp,
                            active: !emp.active,
                          }).then(fetchEmployees)
                        }
                      />
                      <span className="slider"></span>
                    </label>
                  </td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => {
                        setEditData(emp);
                        setShowForm(true);
                      }}
                    >
                      <FaEdit />
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => {
                        setSelectedId(emp.id);
                        setShowDelete(true);
                      }}
                    >
                      <FaTrash />
                    </button>
                    <button
                      className="print-btn"
                      onClick={() => window.print()}
                    >
                      <FaPrint />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <EmployeeForm
        show={showForm}
        editData={editData}
        onClose={() => {
          setShowForm(false);
          setEditData(null);
        }}
        onSave={async (data) => {
          if (editData) {
            await updateEmployeeApi(editData.id, data);
          } else {
            await addEmployeeApi({ ...data, id: "EMP" + Date.now() });
          }
          setShowForm(false);
          setEditData(null);
          fetchEmployees();
        }}
      />
      <ConfirmPopup
        show={showDelete}
        title="Delete Employee"
        message="Are you sure you want to delete this employee?"
        onConfirm={async () => {
          await deleteEmployeeApi(selectedId);
          setShowDelete(false);
          fetchEmployees();
        }}
        onClose={() => setShowDelete(false)}
      />
      <ConfirmPopup
        show={showLogout}
        title="Logout"
        message="Are you sure you want to logout?"
        onConfirm={() => {
          localStorage.removeItem("user");
          window.location.href = "/";
        }}
        onClose={() => setShowLogout(false)}
      />
    </div>
  );
};

export default Dashboard;
