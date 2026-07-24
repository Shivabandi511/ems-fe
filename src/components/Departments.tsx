import "./Departments.css";

const departments = [
  {
    id: 1,
    name: "Information Technology",
    manager: "John Doe",
    employees: 25,
  },
  {
    id: 2,
    name: "Human Resources",
    manager: "Rahul Sharma",
    employees: 12,
  },
  {
    id: 3,
    name: "Finance",
    manager: "Priya Singh",
    employees: 15,
  },
  {
    id: 4,
    name: "Marketing",
    manager: "David Wilson",
    employees: 10,
  },
];

const Departments = () => {
  return (
    <div className="departments">
      <h2>Departments</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Department</th>
            <th>Manager</th>
            <th>Employees</th>
          </tr>
        </thead>

        <tbody>
          {departments.map((dept) => (
            <tr key={dept.id}>
              <td>{dept.id}</td>
              <td>{dept.name}</td>
              <td>{dept.manager}</td>
              <td>{dept.employees}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Departments;