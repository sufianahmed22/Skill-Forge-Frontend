// src/components/admin/UserActivity.jsx

import React, { useEffect } from 'react';
import { FaUser, FaEnvelope, FaDollarSign, FaCrown } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from '../../redux/slices/usersSlice';

const UserActivity = () => {
  const dispatch = useDispatch();
  const { list: users, loading, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  if (loading) {
    return <p className="text-spark text-center mt-8">Loading users...</p>;
  }

  if (error) {
    return <p className="text-ember-hot text-center mt-8">Failed to load users: {error}</p>;
  }

  if (!users.length) return <p className="text-spark text-center mt-8">No users found.</p>;

  return (
    <div className="text-spark p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">User Login & Course Activity</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {users.map((user) => (
          <div
            key={user._id}
            className="bg-gradient-to-br from-panel to-panel-raised border border-ember-core/60 rounded-2xl p-5 shadow hover:shadow-lg transition-transform"
          >
            <div className="mb-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <FaUser className="text-steel" /> {user.name}
              </h2>
              <p className="text-steel-dim flex items-center gap-2 text-sm mt-1">
                <FaEnvelope /> {user.email}
              </p>
            </div>

            <div className="mb-3">
              <h3 className="text-sm text-steel-dim mb-1">Selected Categories:</h3>
              <ul className="list-disc list-inside text-steel text-sm">
                {user.selectedCategories?.length
                  ? user.selectedCategories.map((cat, i) => <li key={i}>{cat}</li>)
                  : <li>No courses yet</li>}
              </ul>
            </div>

            <div className="flex items-center justify-between text-sm mt-4">
              <p className="flex items-center gap-2 text-green-400">
                <FaDollarSign /> Spent: ${user.spent ?? 0}
              </p>
              <p className="flex items-center gap-2 text-yellow-400">
                <FaCrown /> {user.subscribed ? 'Subscribed' : 'Free User'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserActivity;
