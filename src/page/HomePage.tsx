import { useState, useEffect, } from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";


interface User {
  id: number;
  name: string;
  username: string;
}

const HomePage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);//จุดต่างจากหน้า detail หน้านี้ใช้ array
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // const navigate = useNavigate();

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }

      const data = await response.json();
      setUsers(data);
    } catch (err) {
      console.error(err);
      setError("Unable to retrieve user data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-icon">⚠️</div>
        <h2>Something went wrong</h2>
        <p>{error}</p>
        <button className="btn-retry" onClick={fetchUsers}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="homepage-container">
      <div className="page-header">
        <div>
          <h2>User Directory</h2>
          <p>Manage and monitor all active accounts</p>
        </div>
        <div className="stat-badge">
          <span>Total Users:</span>
          <strong>{users.length}</strong>
        </div>
      </div>

      <div className="users-grid">
        {users.map((user, index) => {
          // ✅ 1. ใส่ console.log ตรงนี้เพื่อดูข้อมูล
          console.log(`Rendering user #${index + 1}:`, user);
          
          return (
            <Link key={user.id} className="user-card" to = {`/users/${user.id}`}>
              <div className="card-header">
                <div className="user-avatar">{user.name.charAt(0)}</div>
                <span className="status-dot"></span>
              </div>

              <div className="user-info">
                <h3 className="user-name">{user.name}</h3>
                <p className="user-username">@{user.username}</p>
              </div>

              <div className="user-actions">
                <Link className="action-btn view" title="View Profile"  to={`/users/${user.id}`}>
                  <span>View</span>
                </Link>
                <Link className="action-btn edit" title="Edit" to ={`/users/${user.id}/edit`}>
                  <span>Edit</span>
                </Link>
                <Link className="action-btn delete" title="Delete" to={`/users/${user.id}/delete`}>
                  <span>Delete</span>
                </Link>
              </div>
            </Link> 
          );
        })}
        {/* ======================================================= */}
      </div>
    </div>
  );
};

export default HomePage;
