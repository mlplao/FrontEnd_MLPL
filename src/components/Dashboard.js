import React from "react";
import "./Homepage.css";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();

    return (
        <>
            <h1>Dashboard</h1>
            <div className="homepage-container">
                <div className="button-container">
                    <button
                        className="homepage-button"
                        onClick={() => navigate("/homepage")}
                    >
                        Homepage
                    </button>
                    <button
                        className="homepage-button"
                        onClick={() => navigate("/students")}
                    >
                        View Students
                    </button>
                    <button
                        className="homepage-button"
                        onClick={() => navigate("/add-student")}
                    >
                        Add Students
                    </button>
                </div>
            </div>
        </>
    );
}

export default Dashboard;
