import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../page/UserDetailPage.css";

// Interface (เหมือนเดิม)
interface UserDetailData {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
  };
  address: {
    street: string;
    city: string;
    zipcode: string;
  };
}

const UserDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [user, setUser] = useState<UserDetailData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSingleUser = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${id}`
        );

        if (!response.ok) {
          throw new Error("User not found");
        }

        const data = await response.json();
        setUser(data);
       
        console.log("Fetched User Full Object:", data);

      } catch (err) {
        setError("Could not load user details.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchSingleUser();
    }
  }, [id]);

  if (loading) return <div className="loading-container"><div className="spinner"></div></div>;
  
  if (error || !user) return (
    <div className="error-container">
        <h2>⚠️ Error</h2>
        <p>{error}</p>
        <button className="btn-retry" onClick={() => navigate("/users")}>Back to Users</button>
    </div>
  );

  return (
    <div className="detail-container">
      <button className="back-btn" onClick={() => navigate("/users")}>
        ← Back to Directory
      </button>

    
      <div style={{ display: 'none' }}>
        {Object.entries(user).map(([key, value], index) => {
            
            console.log(`Field ${index + 1} - Key: ${key}, Value:`, value);
            return null; 
        })}
      </div>

      <div className="detail-card">
        <div className="detail-header">
            <div className="detail-avatar-large">
                {user.name.charAt(0)}
            </div>
            <div className="detail-title">
                <h1>{user.name}</h1>
                <span className="username-badge">@{user.username}</span>
            </div>
        </div>

        <div className="detail-body">
            <div className="detail-section">
                <h3>Contact Info</h3>
                <div className="info-row">
                    <span className="label">Email:</span>
                    <span className="value">{user.email}</span>
                </div>
                <div className="info-row">
                    <span className="label">Phone:</span>
                    <span className="value">{user.phone}</span>
                </div>
                <div className="info-row">
                    <span className="label">Website:</span>
                    <a href={`http://${user.website}`} target="_blank" rel="noreferrer" className="value link">
                        {user.website}
                    </a>
                </div>
            </div>

            <div className="detail-section">
                <h3>Company & Work</h3>
                <div className="info-row">
                    <span className="label">Company:</span>
                    <span className="value">{user.company.name}</span>
                </div>
                <div className="info-row">
                    <span className="label">Catchphrase:</span>
                    <span className="value italic">"{user.company.catchPhrase}"</span>
                </div>
            </div>

            <div className="detail-section">
                <h3>Address</h3>
                <p className="address-text">
                    {user.address.street}, {user.address.city}<br/>
                    Zipcode: {user.address.zipcode}
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;