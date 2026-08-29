import React from "react";

const PropertyTableSkeleton = () => {
  return (
    <div className="animate-pulse">
      {/* Table Header */}
      <div className="border-b border-gray-200">
        <div className="flex py-4">
          <div className="w-1/3">
            <div className="h-4 bg-gray-200 rounded w-32"></div>
          </div>
          <div className="w-1/6">
            <div className="h-4 bg-gray-200 rounded w-24"></div>
          </div>
          <div className="w-1/4">
            <div className="h-4 bg-gray-200 rounded w-28"></div>
          </div>
          <div className="w-1/6">
            <div className="h-4 bg-gray-200 rounded w-20"></div>
          </div>
        </div>
      </div>

      {/* Table Rows */}
      {[1, 2, 3].map((index) => (
        <div key={index} className="border-b border-gray-200">
          <div className="flex py-6 items-center">
            {/* Property Image & Title */}
            <div className="w-1/3">
              <div className="flex items-center">
                <div className="w-24 h-20 bg-gray-200 rounded"></div>
                <div className="ml-4 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-48"></div>
                  <div className="h-3 bg-gray-200 rounded w-24"></div>
                </div>
              </div>
            </div>

            {/* Date */}
            <div className="w-1/6">
              <div className="h-4 bg-gray-200 rounded w-24"></div>
            </div>

            {/* Address */}
            <div className="w-1/4">
              <div className="h-4 bg-gray-200 rounded w-32"></div>
            </div>

            {/* Actions */}
            <div className="w-1/6">
              <div className="flex space-x-2">
                <div className="w-8 h-8 bg-gray-200 rounded"></div>
                <div className="w-8 h-8 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PropertyTableSkeleton;
