import React from 'react';
import Leaderboard from './Leaderboard';
import './Dashboard.scss';

const Dashboard: React.FC = () => {
    // TODO: Get token from auth context/Redux
    const token = localStorage.getItem('authToken') || '';

    // TODO: Get courses from Redux/API
    const courses = [
        { id: 'overall', name: 'Overall' },
        { id: '811', name: 'English' },
        // Add more courses as needed
    ];

    return (
        <div className="dashboard">
            <div className="row">
                <div className="col-6">
                    <h1>Hello Dashboard</h1>
                    <p>Welcome to DIKSHA COURSES</p>
                </div>
                <div className="col-6">
                    <div className="dashboard__leaderboard">
                        <Leaderboard token="eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJodHRwczovL2Rldi1sZWFybmluZy5kaWtzaGEuZ292LmluIiwidXNlciI6eyJpZCI6IjE1NjA0In0sImlhdCI6MTc2ODkwMTA4NywiZXhwIjoxNzY4OTg3NDg3fQ.VXOmWGDV3VKRfivbwHs9GRtH2hca5NybhIfiSVs_p3A" courses={courses} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
