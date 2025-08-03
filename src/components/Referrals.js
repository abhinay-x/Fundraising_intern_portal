import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { mockApiService } from '../utils/api';
import {
  Users,
  UserPlus,
  Copy,
  Check,
  Calendar,
  DollarSign,
  Share2,
  ExternalLink,
  AlertCircle,
  TrendingUp,
  Loader
} from 'lucide-react';

const Referrals = () => {
  const { referrals, setReferrals, intern, loading, setLoading } = useApp();
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const fetchReferrals = async () => {
      setLoading(true);
      try {
        const data = await mockApiService.getReferrals();
        setReferrals(data);
      } catch (error) {
        console.error('Error fetching referrals:', error);
      } finally {
        setLoading(false);
      }
    };

    if (referrals.length === 0) {
      fetchReferrals();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [referrals.length]);

  const copyReferralCode = async () => {
    if (!intern?.referralCode) return;
    
    try {
      await navigator.clipboard.writeText(intern.referralCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const shareReferralLink = async () => {
    const shareData = {
      title: 'Join FundRaise Portal',
      text: `Join me on FundRaise Portal using my referral code: ${intern?.referralCode}`,
      url: `https://fundraise-portal.com/signup?ref=${intern?.referralCode}`
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      copyReferralCode();
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      active: 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200',
      pending: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200',
      inactive: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
    };
    return colors[status] || colors.pending;
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return '✅';
      case 'pending': return '⏳';
      case 'inactive': return '⭕';
      default: return '⏳';
    }
  };

  const totalReferralEarnings = referrals.reduce((sum, ref) => sum + ref.donations, 0);
  const activeReferrals = referrals.filter(ref => ref.status === 'active').length;
  const pendingReferrals = referrals.filter(ref => ref.status === 'pending').length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Loader className="animate-spin h-12 w-12 text-blue-500 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading referrals...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-400 to-blue-500 rounded-2xl mb-4">
              <Users className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Referral Program
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Invite friends and earn rewards for every successful referral
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="-mb-px flex justify-center space-x-8">
              {[
                { id: 'overview', label: 'Overview', icon: TrendingUp },
                { id: 'referrals', label: 'My Referrals', icon: Users },
                { id: 'share', label: 'Share & Earn', icon: Share2 }
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                    activeTab === id
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center">
                  <div className="bg-blue-100 dark:bg-blue-900/20 p-3 rounded-full mr-4">
                    <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Referrals</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{referrals.length}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center">
                  <div className="bg-green-100 dark:bg-green-900/20 p-3 rounded-full mr-4">
                    <UserPlus className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{activeReferrals}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center">
                  <div className="bg-yellow-100 dark:bg-yellow-900/20 p-3 rounded-full mr-4">
                    <AlertCircle className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{pendingReferrals}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center">
                  <div className="bg-purple-100 dark:bg-purple-900/20 p-3 rounded-full mr-4">
                    <DollarSign className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Earnings</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      ₹{(totalReferralEarnings || 0).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Referral Code Section */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Your Referral Code</h3>
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg p-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    {intern?.referralCode}
                  </div>
                  <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                    <button
                      onClick={copyReferralCode}
                      className="flex items-center justify-center space-x-2 px-4 py-2 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg border border-gray-200 dark:border-gray-600 transition-colors duration-200"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-green-500" />
                          <span className="text-green-500">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Copy Code</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={shareReferralLink}
                      className="flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200"
                    >
                      <Share2 className="h-4 w-4" />
                      <span>Share Link</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* How it Works */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">How Referrals Work</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4">
                  <div className="bg-blue-100 dark:bg-blue-900/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Share2 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">1. Share Your Code</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Share your unique referral code with friends and family
                  </p>
                </div>
                
                <div className="text-center p-4">
                  <div className="bg-green-100 dark:bg-green-900/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <UserPlus className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">2. They Sign Up</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    When they join using your code, they become your referral
                  </p>
                </div>
                
                <div className="text-center p-4">
                  <div className="bg-purple-100 dark:bg-purple-900/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <DollarSign className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">3. Earn Rewards</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Get 5% of their donations as bonus to your total
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Referrals Tab */}
        {activeTab === 'referrals' && (
          <div className="space-y-6">
            {referrals.length === 0 ? (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-12 shadow-lg border border-gray-200 dark:border-gray-700 text-center">
                <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No Referrals Yet</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Start sharing your referral code to see your referred friends here
                </p>
                <button
                  onClick={() => setActiveTab('share')}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Share Now
                </button>
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Your Referrals ({referrals.length})
                  </h2>
                </div>
                
                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                  {referrals.map((referral) => (
                    <div key={referral.id} className="px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                            <span className="text-white font-semibold text-lg">
                              {referral.name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                              {referral.name}
                            </h3>
                            <div className="flex items-center space-x-4 mt-1">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(referral.status)}`}>
                                <span className="mr-1">{getStatusIcon(referral.status)}</span>
                                {referral.status.charAt(0).toUpperCase() + referral.status.slice(1)}
                              </span>
                              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                <Calendar className="h-4 w-4 mr-1" />
                                Joined {new Date(referral.joinedDate).toLocaleDateString()}
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="text-xl font-bold text-gray-900 dark:text-white">
                            ₹{(referral.donations || 0).toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            Total Donated
                          </div>
                          {referral.donations > 0 && (
                            <div className="text-xs text-green-600 dark:text-green-400 mt-1">
                              Your bonus: ₹{Math.floor((referral.donations || 0) * 0.05).toLocaleString()}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Share & Earn Tab */}
        {activeTab === 'share' && (
          <div className="space-y-8">
            {/* Share Options */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Share Your Referral Code</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Referral Code Card */}
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
                  <h4 className="font-semibold mb-2">Your Referral Code</h4>
                  <div className="text-2xl font-bold mb-4">{intern?.referralCode}</div>
                  <button
                    onClick={copyReferralCode}
                    className="flex items-center space-x-2 w-full justify-center px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors duration-200"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>
                
                {/* Share Link Card */}
                <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-xl p-6 text-white">
                  <h4 className="font-semibold mb-2">Referral Link</h4>
                  <div className="text-sm mb-4 opacity-90">
                    fundraise-portal.com/signup?ref={intern?.referralCode}
                  </div>
                  <button
                    onClick={shareReferralLink}
                    className="flex items-center space-x-2 w-full justify-center px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors duration-200"
                  >
                    <Share2 className="h-4 w-4" />
                    <span>Share Link</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Earnings Potential */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Earnings Potential</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">₹250</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Per ₹5,000 referral</div>
                </div>
                
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">₹500</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Per ₹10,000 referral</div>
                </div>
                
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">₹1,000+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Top referrers monthly</div>
                </div>
              </div>
            </div>

            {/* Share Tips */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Sharing Tips</h3>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-blue-100 dark:bg-blue-900/20 p-2 rounded-full mt-1">
                    <ExternalLink className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">Social Media</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Share on Facebook, Twitter, Instagram, and LinkedIn to reach more people
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="bg-green-100 dark:bg-green-900/20 p-2 rounded-full mt-1">
                    <Users className="h-4 w-4 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">Personal Network</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Reach out to friends, family, and colleagues who care about fundraising
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="bg-purple-100 dark:bg-purple-900/20 p-2 rounded-full mt-1">
                    <Share2 className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">WhatsApp Groups</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Share in relevant WhatsApp groups and communities
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Referrals;