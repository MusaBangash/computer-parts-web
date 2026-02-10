import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../utils/api';

interface UserData {
  name: string;
  email: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zip?: string;
    country?: string;
  };
}

export const ProfilePage: React.FC = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !token) {
      navigate('/login');
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await authAPI.getProfile();
        setUserData(response.data);
      } catch (error) {
        console.error('Failed to fetch profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user, token, navigate]);

  const handleSave = async () => {
    if (!userData) return;

    setIsSaving(true);
    try {
      await authAPI.updateProfile(userData);
      setIsEditing(false);
      alert('Profile updated successfully');
    } catch (error) {
      alert('Failed to update profile');
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto py-8 text-center">
        <p className="text-lg">Loading...</p>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="max-w-7xl mx-auto py-8 text-center">
        <p className="text-lg text-red-600">Failed to load profile</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8">
        <h1 className="text-4xl font-bold mb-8">My Profile</h1>

        <div className="space-y-4 mb-6">
          <div>
            <label className="block font-bold mb-2">Name</label>
            {isEditing ? (
              <input
                type="text"
                value={userData.name}
                onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                className="w-full border border-gray-300 rounded px-4 py-2"
              />
            ) : (
              <p className="text-gray-700 py-2">{userData.name}</p>
            )}
          </div>

          <div>
            <label className="block font-bold mb-2">Email</label>
            <p className="text-gray-700 py-2">{userData.email}</p>
          </div>

          {isEditing && (
            <>
              <div>
                <label className="block font-bold mb-2">Street</label>
                <input
                  type="text"
                  value={userData.address?.street || ''}
                  onChange={(e) => setUserData({
                    ...userData,
                    address: { ...userData.address, street: e.target.value }
                  })}
                  className="w-full border border-gray-300 rounded px-4 py-2"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold mb-2">City</label>
                  <input
                    type="text"
                    value={userData.address?.city || ''}
                    onChange={(e) => setUserData({
                      ...userData,
                      address: { ...userData.address, city: e.target.value }
                    })}
                    className="w-full border border-gray-300 rounded px-4 py-2"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-2">State</label>
                  <input
                    type="text"
                    value={userData.address?.state || ''}
                    onChange={(e) => setUserData({
                      ...userData,
                      address: { ...userData.address, state: e.target.value }
                    })}
                    className="w-full border border-gray-300 rounded px-4 py-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold mb-2">Zip Code</label>
                  <input
                    type="text"
                    value={userData.address?.zip || ''}
                    onChange={(e) => setUserData({
                      ...userData,
                      address: { ...userData.address, zip: e.target.value }
                    })}
                    className="w-full border border-gray-300 rounded px-4 py-2"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-2">Country</label>
                  <input
                    type="text"
                    value={userData.address?.country || ''}
                    onChange={(e) => setUserData({
                      ...userData,
                      address: { ...userData.address, country: e.target.value }
                    })}
                    className="w-full border border-gray-300 rounded px-4 py-2"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        <div className="flex gap-4">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold px-6 py-2 rounded"
              >
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-400 hover:bg-gray-500 text-white font-bold px-6 py-2 rounded"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2 rounded"
            >
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
