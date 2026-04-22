import API from "../api/auth";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await API.post("/auth/logout");

      localStorage.removeItem("token");

      alert("Logout berhasil");
      navigate("/");
    } catch (err) {
      alert("Logout gagal");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Dashboard</h1>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}