import { useAuth } from "../context/AuthContext";
import AccessDenied from "../pages/AccesDenied";

export default function ProtectedRoute({ children }) {
  const { user } = useAuth();

  if (!user) {
    return <AccessDenied />;
  }

  return children;
}