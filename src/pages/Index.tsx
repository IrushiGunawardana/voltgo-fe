import { Navigate } from "react-router-dom";

// Redirect to login by default - in a real app you'd check auth state
const Index = () => {
  return <Navigate to="/login" replace />;
};

export default Index;
