import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="text-center">
                <h1 className="mt-4 text-3xl font-extrabold text-gray-900">
                  Welcome to your Dashboard!
                </h1>
                <p className="mt-2 text-lg text-gray-600">
                  Hello, <span className="font-semibold text-indigo-600">{user?.name}</span>! 
                  You have successfully logged in to your account.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
