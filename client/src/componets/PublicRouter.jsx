import { Navigate } from "react-router";
import { useSelector } from "react-redux";

const PublicRouter = ({ children }) => {
  const user = useSelector((state) => state.user);

  if (user) {
    return <Navigate to="/" />;
  }

  return children;
};

export default PublicRouter