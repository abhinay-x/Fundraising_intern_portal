import React from 'react';
import { useApp } from '../context/AppContext';
import { authService } from '../utils/auth';
import { 
  Shield, 
  User, 
  Key, 
  CheckCircle, 
  XCircle,
  Info
} from 'lucide-react';

const AuthTest = () => {
  const { user, isAuthenticated, token } = useApp();

  const testAuthStatus = () => {
    const storedToken = authService.getStoredToken();
    const isValidToken = authService.validateToken(storedToken);
    const storedUser = authService.getStoredUser();
    
    return {
      hasToken: !!storedToken,
      isValidToken,
      hasStoredUser: !!storedUser,
      contextAuthenticated: isAuthenticated,
      contextUser: !!user,
      contextToken: !!token
    };
  };

  const authStatus = testAuthStatus();

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Shield className="h-6 w-6 text-blue-500" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Authentication Status
          </h1>
        </div>

        {/* Current User Info */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            Current User
          </h2>
          {user ? (
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <User className="h-5 w-5 text-green-500" />
                <span className="font-medium text-green-800 dark:text-green-200">
                  {user.name}
                </span>
              </div>
              <div className="text-sm text-green-700 dark:text-green-300 space-y-1">
                <p>Email: {user.email}</p>
                <p>Role: {user.role}</p>
                <p>Department: {user.department}</p>
                <p>Joined: {user.joinedDate}</p>
                <p>Referral Code: {user.referralCode}</p>
              </div>
            </div>
          ) : (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <XCircle className="h-5 w-5 text-red-500" />
                <span className="text-red-800 dark:text-red-200">No user logged in</span>
              </div>
            </div>
          )}
        </div>

        {/* Authentication Status */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            Authentication Status
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Context Authenticated
                </span>
                {authStatus.contextAuthenticated ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500" />
                )}
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Context User
                </span>
                {authStatus.contextUser ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500" />
                )}
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Context Token
                </span>
                {authStatus.contextToken ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500" />
                )}
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Stored Token
                </span>
                {authStatus.hasToken ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500" />
                )}
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Valid Token
                </span>
                {authStatus.isValidToken ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500" />
                )}
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Stored User
                </span>
                {authStatus.hasStoredUser ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500" />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Token Info */}
        {token && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Token Information
            </h2>
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Key className="h-5 w-5 text-blue-500" />
                <span className="font-medium text-blue-800 dark:text-blue-200">
                  Current Token
                </span>
              </div>
              <div className="text-xs font-mono text-blue-700 dark:text-blue-300 break-all">
                {token}
              </div>
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Info className="h-5 w-5 text-yellow-500" />
            <span className="font-medium text-yellow-800 dark:text-yellow-200">
              Test Instructions
            </span>
          </div>
          <div className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
            <p>• Try logging out and logging back in</p>
            <p>• Refresh the page to test session persistence</p>
            <p>• Check if the token expires after 24 hours</p>
            <p>• Test registration with a new account</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthTest; 