import React from 'react';

const StatsCard = ({ title, value, icon, bgClass }) => {
    return (
        <div className="stats-card">
            <div className={`icon-box ${bgClass}`}>
                {icon}
            </div>
            <div>
                <div className="text-secondary text-uppercase fw-bold" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>{title}</div>
                <div className="fw-bold text-dark mt-1" style={{ fontSize: '1.75rem', lineHeight: '1' }}>{value}</div>
            </div>
        </div>
    );
};

export default StatsCard;
