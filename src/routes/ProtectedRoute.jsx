import { Navigate } from "react-router-dom";
import { useStore } from "../store/useStore";

function ProtectedRoute({ children, type }) {
  const user = useStore((state) => state.user);
  const categories = useStore((state) => state.categories);

  const hasUser =
    user.name && user.username && user.email && user.mobile;

  if (type === "categories") {
    return hasUser ? children : <Navigate to="/login" replace />;
  }

  if (type === "dashboard") {
    return hasUser && categories.length >= 3 ? children : <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;