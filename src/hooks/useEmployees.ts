import { useQuery } from "@tanstack/react-query";
import { fetchEmployees } from "../api/employeeApi";

export const useEmployees = () => {
  return useQuery({
    queryKey: ["employees"],
    queryFn: fetchEmployees,

    // Cache data for 5 minutes
    staleTime: 1000 * 60 * 5,

    // Keep cached data for 10 minutes
    gcTime: 1000 * 60 * 10,

    retry: 2,

    refetchOnWindowFocus: false,
  });
};
