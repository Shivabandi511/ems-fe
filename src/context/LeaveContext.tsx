import { createContext, useContext, useState } from "react";
import type { Leave } from "../types/Leave";

interface LeaveContextType {
  leaves: Leave[];
  addLeave: (leave: Leave) => void;
  updateLeaveStatus: (
    id: number,
    status: "Approved" | "Rejected"
  ) => void;
  deleteLeave: (id: number) => void;
}

const LeaveContext = createContext<LeaveContextType | undefined>(undefined);

export const LeaveProvider = ({ children }: { children: React.ReactNode }) => {
  const [leaves, setLeaves] = useState<Leave[]>([]);

  const addLeave = (leave: Leave) => {
    setLeaves((prev) => [...prev, leave]);
  };

  const updateLeaveStatus = (
    id: number,
    status: "Approved" | "Rejected"
  ) => {
    setLeaves((prev) =>
      prev.map((leave) =>
        leave.id === id ? { ...leave, status } : leave
      )
    );
  };

  const deleteLeave = (id: number) => {
    setLeaves((prev) =>
      prev.filter((leave) => leave.id !== id)
    );
  };

  // 👇 Put the provider here
  return (
    <LeaveContext.Provider
      value={{
        leaves,
        addLeave,
        updateLeaveStatus,
        deleteLeave,
      }}
    >
      {children}
    </LeaveContext.Provider>
  );
};

export const useLeave = () => {
  const context = useContext(LeaveContext);

  if (!context) {
    throw new Error("useLeave must be used within LeaveProvider");
  }

  return context;
};