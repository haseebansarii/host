
import { Navigate } from "react-router-dom";

const AdminCustomers = () => {
  // Redirect to the new CustomerManagement page
  return <Navigate to="/admin/customers" replace />;
};

export default AdminCustomers;
