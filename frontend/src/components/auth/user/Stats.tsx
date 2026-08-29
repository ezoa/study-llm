"use client";

import TopStateBlock from '@/components/property/dashboard/dashboard-home/TopStateBlock';
import useAuthStore from '@/services/auth.service';
import { UserType } from '@/types/auth';

const Stats = () => {
  const { user } = useAuthStore();


  return (
    <div className="profile-section card border-0 shadow-sm rounded">
      <div className={`row p-4`}>
        <TopStateBlock isAgent={user?.userType === UserType.USER} />
      </div>
    </div>
  );
};

export default Stats;