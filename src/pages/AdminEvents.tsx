
import { Navigate } from "react-router-dom";

const AdminEvents = () => {
  // Redirect to the new AdminEventManagement page
  return <Navigate to="/admin/events" replace />;
};

export default AdminEvents;
