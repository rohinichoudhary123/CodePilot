import { Navigate } from "react-router";
import { useSelector } from "react-redux";

const ProtectedRouter = ({ children }) => {
  const user = useSelector((state) => state.user);

  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRouter;