import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div>
      <Link to="/dashboard">Dashboard</Link> |{" "}
      <Link to="/policies">Policies</Link> |{" "}
      <Link to="/claims">Claims</Link> |{" "}
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Navbar;