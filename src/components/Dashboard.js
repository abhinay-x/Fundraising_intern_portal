import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { mockApiService } from '../utils/api';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import {
  TrendingUp,
  Users,
  Gift,
  Copy,
  Check,
  Calendar,
  Target,
  Award,
  DollarSign,
  Share2,
  Loader
} from 'lucide-react';

const Dashboard = () => {
  const { intern, setInternData, setDonations, donations, loading, setLoading } = useApp();
  const [copied, setCopied] = useState(false);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (loading) return; // Prevent multiple simultaneous calls
      
      setLoading(true);
      try {
        const [internData, donationsData] = await Promise.all([
          mockApiService.getInternData(),
          mockApiService.getDonations()
        ]);
        
        console.log('Fetched intern data:', internData);
        console.log('Fetched donations data:', donationsData);
        
        // Set the data directly
        setInternData(internData);
        setDonations(donationsData);
        
        // Calculate stats
        const totalDonations = internData.totalDonations;
        const progressPercentage = (totalDonations / internData.donationGoal) * 100;
        const remainingAmount = internData.donationGoal - totalDonations;
        
        setStats({
          totalDonations,
          progressPercentage: Math.min(progressPercentage, 100),
          remainingAmount: Math.max(remainingAmount, 0),
          donationsThisMonth: donationsData.filter(d => 
            new Date(d.date).getMonth() === new Date().getMonth()
          ).reduce((sum, d) => sum + d.amount, 0)
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    // Fetch data if we don't have intern data or if we don't have stats
    if (!intern || !stats) {
      fetchDashboardData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [intern, stats]);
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

  const getBadgeInfo = (badge) => {
    const badges = {
      bronze: { color: 'bg-amber-600', text: 'Bronze', icon: '🥉' },
      silver: { color: 'bg-gray-400', text: 'Silver', icon: '🥈' },
      gold: { color: 'bg-yellow-500', text: 'Gold', icon: '🥇' },
      platinum: { color: 'bg-purple-600', text: 'Platinum', icon: '💎' }
    };
    return badges[badge] || badges.bronze;
  };

  const getNextBadgeInfo = (currentDonations) => {
    if (currentDonations < 2000) return { badge: 'Bronze', amount: 2000, color: 'text-amber-600' };
    if (currentDonations < 5000) return { badge: 'Silver', amount: 5000, color: 'text-gray-500' };
    if (currentDonations < 10000) return { badge: 'Gold', amount: 10000, color: 'text-yellow-500' };
    return { badge: 'Platinum', amount: 15000, color: 'text-purple-600' };
  };

  const badgeInfo = useMemo(() => getBadgeInfo(intern?.badge), [intern?.badge]);
  const nextBadge = useMemo(() => getNextBadgeInfo(intern?.totalDonations || 0), [intern?.totalDonations]);
  
  const chartData = useMemo(() => {
    if (!Array.isArray(donations) || donations.length === 0) return [];
    
    return donations.map((d, index) => ({
      date: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      amount: d.amount,
      cumulative: donations.slice(0, index + 1).reduce((sum, item) => sum + item.amount, 0)
    }));
  }, [donations]);

  if (loading || !intern || !stats) {
    console.log('Loading state:', { loading, intern: !!intern, stats: !!stats });
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Loader className="animate-spin h-12 w-12 text-blue-500 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Debug: Log intern data
  console.log('Intern data:', intern);

  // Only show loading if intern data is completely missing
  if (!intern) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Loader className="animate-spin h-12 w-12 text-blue-500 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading intern data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold mb-2">
                  Welcome back, {intern?.name || 'User'}! 👋
                </h1>
                <p className="text-blue-100 mb-4 sm:mb-0">
                  You're doing great! Keep up the fantastic work.
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <div className={`${badgeInfo.color} px-4 py-2 rounded-full text-white font-semibold flex items-center space-x-2`}>
                  <span>{badgeInfo.icon}</span>
                  <span>{badgeInfo.text}</span>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">#{intern?.rank || 'N/A'}</div>
                  <div className="text-xs text-blue-200">Rank</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Donations */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Raised</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  ₹{stats.totalDonations.toLocaleString()}
                </p>
              </div>
              <div className="bg-green-100 dark:bg-green-900/20 p-3 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </div>

          {/* This Month */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">This Month</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  ₹{stats.donationsThisMonth.toLocaleString()}
                </p>
              </div>
              <div className="bg-blue-100 dark:bg-blue-900/20 p-3 rounded-full">
                <Calendar className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </div>

          {/* Goal Progress */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Goal Progress</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stats.progressPercentage.toFixed(1)}%
                </p>
              </div>
              <div className="bg-purple-100 dark:bg-purple-900/20 p-3 rounded-full">
                <Target className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </div>

          {/* Remaining */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Remaining</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  ₹{stats.remainingAmount.toLocaleString()}
                </p>
              </div>
              <div className="bg-orange-100 dark:bg-orange-900/20 p-3 rounded-full">
                <TrendingUp className="h-6 w-6 text-orange-600 dark:text-orange-400" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Progress Section */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Donation Goal Progress
              </h3>
              
              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    ₹{stats.totalDonations.toLocaleString()} of ₹{(intern?.donationGoal || 0).toLocaleString()}
                  </span>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {stats.progressPercentage.toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${stats.progressPercentage}%` }}
                  ></div>
                </div>
              </div>

              {/* Next Badge */}
              {stats.remainingAmount > 0 && (
                <div className="bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-700 dark:to-blue-900/20 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Next Badge</p>
                      <p className={`font-semibold ${nextBadge.color}`}>
                        {nextBadge.badge} Badge
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600 dark:text-gray-400">Needed</p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        ₹{(nextBadge.amount - (intern?.totalDonations || 0)).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Donations Chart */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Donations Trend
              </h3>
              <div className="h-64">
  <ResponsiveContainer width="100%" height="100%">
    <LineChart data={chartData}>
      <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
      <XAxis 
        dataKey="date" 
        stroke="#6B7280"
        fontSize={12}
      />
      <YAxis 
        stroke="#6B7280"
        fontSize={12}
        tickFormatter={(value) => `₹${value}`}
      />
      <Tooltip 
        contentStyle={{
          backgroundColor: '#1F2937',
          border: 'none',
          borderRadius: '8px',
          color: '#F9FAFB'
        }}
        formatter={(value, name) => [`₹${value}`, name === 'cumulative' ? 'Total Raised' : 'Daily Amount']}
      />
      <Line 
        type="monotone" 
        dataKey="cumulative" 
        stroke="#3B82F6" 
        strokeWidth={3}
        dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
        isAnimationActive={false}
      />
    </LineChart>
  </ResponsiveContainer>
  {chartData.length === 0 && (
    <div className="absolute inset-0 flex items-center justify-center text-gray-500 dark:text-gray-400">
      <p>No donation data available</p>
    </div>
  )}
</div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Referral Code */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <Share2 className="h-5 w-5 mr-2" />
                Your Referral Code
              </h3>
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg p-4 mb-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {intern?.referralCode || 'N/A'}
                  </p>
                  <button
                    onClick={copyReferralCode}
                    className="flex items-center justify-center space-x-2 w-full bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-600 transition-colors duration-200"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-green-500" />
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
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                Share this code with friends to earn referral bonuses!
              </p>
            </div>

            {/* Quick Stats */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Quick Stats
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="bg-green-100 dark:bg-green-900/20 p-2 rounded-full">
                      <Users className="h-4 w-4 text-green-600 dark:text-green-400" />
                    </div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Referrals
                    </span>
                  </div>
                  <span className="text-sm font-bold text-gray-900 dark:text-white">
                    {intern?.referrals || 4}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-100 dark:bg-blue-900/20 p-2 rounded-full">
                      <Calendar className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Days Active
                    </span>
                  </div>
                  <span className="text-sm font-bold text-gray-900 dark:text-white">
                    {Math.floor((new Date() - new Date(intern?.joinedDate || new Date())) / (1000 * 60 * 60 * 24))}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="bg-purple-100 dark:bg-purple-900/20 p-2 rounded-full">
                      <Award className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                    </div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Current Rank
                    </span>
                  </div>
                  <span className="text-sm font-bold text-gray-900 dark:text-white">
                    #{intern?.rank || 'N/A'}
                  </span>
                </div>
              </div>
            </div>

            {/* Rewards Preview */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <Gift className="h-5 w-5 mr-2" />
                Rewards
              </h3>
              <div className="space-y-3">
                <div className={`p-3 rounded-lg ${(intern?.totalDonations || 0) >= 2000 ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' : 'bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600'}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Bronze Badge</span>
                    {(intern?.totalDonations || 0) >= 2000 ? (
                      <span className="text-xs text-green-600 dark:text-green-400 font-semibold">Unlocked! 🥉</span>
                    ) : (
                      <span className="text-xs text-gray-500">₹{(2000 - (intern?.totalDonations || 0)).toLocaleString()} remaining</span>
                    )}
                  </div>
                </div>
                
                <div className={`p-3 rounded-lg ${(intern?.totalDonations || 0) >= 5000 ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' : 'bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600'}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Silver Badge</span>
                    {(intern?.totalDonations || 0) >= 5000 ? (
                      <span className="text-xs text-green-600 dark:text-green-400 font-semibold">Unlocked! 🥈</span>
                    ) : (
                      <span className="text-xs text-gray-500">₹{(5000 - (intern?.totalDonations || 0)).toLocaleString()} remaining</span>
                    )}
                  </div>
                </div>
                
                <div className={`p-3 rounded-lg ${(intern?.totalDonations || 0) >= 10000 ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' : 'bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600'}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Gold Badge</span>
                    {(intern?.totalDonations || 0) >= 10000 ? (
                      <span className="text-xs text-green-600 dark:text-green-400 font-semibold">Unlocked! 🥇</span>
                    ) : (
                      <span className="text-xs text-gray-500">₹{(10000 - (intern?.totalDonations || 0)).toLocaleString()} remaining</span>
                    )}
                  </div>
                </div>

                <div className={`p-3 rounded-lg ${(intern?.totalDonations || 0) >= 15000 ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' : 'bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600'}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Platinum Badge</span>
                    {(intern?.totalDonations || 0) >= 15000 ? (
                      <span className="text-xs text-green-600 dark:text-green-400 font-semibold">Unlocked! 💎</span>
                    ) : (
                      <span className="text-xs text-gray-500">₹{(15000 - (intern?.totalDonations || 0)).toLocaleString()} remaining</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;