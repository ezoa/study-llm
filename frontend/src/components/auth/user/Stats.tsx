"use client";

import TopStateBlock from '@/components/property/dashboard/dashboard-home/TopStateBlock';

const Stats = () => {


  return (
    <div className="profile-section card border-0 shadow-sm rounded">
      <div className={`row p-4`}>
        <TopStateBlock />
      </div>
    </div>
  );
};

export default Stats;