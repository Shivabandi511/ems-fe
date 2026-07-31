import { useNavigate } from "react-router-dom";
import "./EmployeeCard.css";

interface EmployeeCardProps {
  employee: {
    id: number;
    name: string;
    email: string;
    department: string;
    designation: string;
    status: string;
    isApi?: boolean;
  };

  onDelete: (id: number) => void;
}

const EmployeeCard = ({
  employee,
  onDelete,
}: EmployeeCardProps) => {
  const navigate = useNavigate();

  return (
    <div className="employee-card">

      <div className="employee-avatar">
        {employee.name.charAt(0).toUpperCase()}
      </div>

      <h3>{employee.name}</h3>

      <p>{employee.email}</p>

      <p>
        <strong>Department:</strong>{" "}
        {employee.department}
      </p>

      <p>
        <strong>Designation:</strong>{" "}
        {employee.designation}
      </p>

      <span
        className={
          employee.status === "Active"
            ? "status active"
            : "status inactive"
        }
      >
        {employee.status}
      </span>

      <div className="card-buttons">

        <button
          className="view-btn"
          onClick={() =>
            navigate(`/employee/${employee.id}`)
          }
        >
          View
        </button>

        {!employee.isApi && (
          <>
            <button
              className="edit-btn"
              onClick={() =>
                navigate(`/employees/edit/${employee.id}`)
              }
            >
              Edit
            </button>

            <button
              className="delete-btn"
              onClick={() => onDelete(employee.id)}
            >
              Delete
            </button>
          </>
        )}

      </div>

    </div>
  );
};

export default EmployeeCard;