import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { mockApiService } from '../utils/api';
import {
  Trophy,
  Search,
  Medal,
  Crown,
  Star,
  TrendingUp,
  Users,
  Loader
} from 'lucide-react';

const Leaderboard = () => {
  const { leaderboard, setLeaderboard, loading, setLoading, intern } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredLeaderboard, setFilteredLeaderboard] = useState([]);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      setLoading(true);
      try {
        const data = await mockApiService.getLeaderboard();
        setLeaderboard(data);
      } catch (error) {
        console.error('Error fetching leaderboard:', error);
      } finally {
        setLoading(false);
      }
    };

    if (leaderboard.length === 0) {
      fetchLeaderboard();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leaderboard.length]);

  useEffect(() => {
    const filtered = leaderboard.filter(person =>
      person.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredLeaderboard(filtered);
  }, [leaderboard, searchTerm]);

  const getBadgeInfo = (badge) => {
    const badges = {
      bronze: { 
        color: 'bg-gradient-to-r from-amber-600 to-yellow-600', 
        textColor: 'text-amber-600',
        icon: '🥉',
        name: 'Bronze'
      },
      silver: { 
        color: 'bg-gradient-to-r from-gray-400 to-gray-600', 
        textColor: 'text-gray-500',
        icon: '🥈',
        name: 'Silver'
      },
      gold: { 
        color: 'bg-gradient-to-r from-yellow-400 to-yellow-600', 
        textColor: 'text-yellow-500',
        icon: '🥇',
        name: 'Gold'
      },
      platinum: { 
        color: 'bg-gradient-to-r from-purple-500 to-indigo-600', 
        textColor: 'text-purple-500',
        icon: '💎',
        name: 'Platinum'
      }
    };
    return badges[badge] || badges.bronze;
  };

  const getRankIcon = (rank) => {
    if (rank === 1) return <Crown className="h-6 w-6 text-yellow-500" />;
    if (rank === 2) return <Medal className="h-6 w-6 text-gray-400" />;
    if (rank === 3) return <Trophy className="h-6 w-6 text-amber-600" />;
    return <Star className="h-5 w-5 text-gray-400" />;
  };

  const getRankBackground = (rank, isCurrentUser) => {
    if (isCurrentUser) return 'bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-2 border-blue-200 dark:border-blue-700';
    if (rank === 1) return 'bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20';
    if (rank === 2) return 'bg-gradient-to-r from-gray-50 to-slate-50 dark:from-gray-800 dark:to-slate-800';
    if (rank === 3) return 'bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20';
    return 'bg-white dark:bg-gray-800';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Loader className="animate-spin h-12 w-12 text-blue-500 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading leaderboard...</p>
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
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl mb-4">
              <Trophy className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Leaderboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              See how you rank among our top fundraising interns
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center">
              <div className="bg-yellow-100 dark:bg-yellow-900/20 p-3 rounded-full mr-4">
                <Crown className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Top Performer</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">
                  {leaderboard[0]?.name}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  ₹{(leaderboard[0]?.donations || 0).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center">
              <div className="bg-blue-100 dark:bg-blue-900/20 p-3 rounded-full mr-4">
                <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Interns</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">
                  {leaderboard.length}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Active fundraisers
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center">
              <div className="bg-green-100 dark:bg-green-900/20 p-3 rounded-full mr-4">
                <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Your Rank</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">
                  #{intern?.rank || 'N/A'}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  ₹{(intern?.totalDonations || 0).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 mb-8">
          <div className="relative max-w-md mx-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search interns..."
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:focus:ring-blue-400"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          {searchTerm && (
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Showing {filteredLeaderboard.length} of {leaderboard.length} interns
              </p>
            </div>
          )}
        </div>

        {/* Leaderboard */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Top Fundraising Interns
            </h2>
          </div>
          
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {filteredLeaderboard.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">
                  {searchTerm ? 'No interns found matching your search.' : 'No data available.'}
                </p>
              </div>
            ) : (
              filteredLeaderboard.map((person) => {
                const badgeInfo = getBadgeInfo(person.badge);
                const isCurrentUser = intern && person.id === intern.id;
                
                return (
                  <div
                    key={person.id}
                    className={`px-6 py-4 transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-700 ${getRankBackground(person.rank, isCurrentUser)}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        {/* Rank */}
                        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full">
                          {person.rank <= 3 ? (
                            getRankIcon(person.rank)
                          ) : (
                            <span className="text-lg font-bold text-gray-600 dark:text-gray-300">
                              {person.rank}
                            </span>
                          )}
                        </div>

                        {/* User Info */}
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                              {person.name}
                              {isCurrentUser && (
                                <span className="ml-2 text-xs bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-2 py-1 rounded-full">
                                  You
                                </span>
                              )}
                            </h3>
                          </div>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${badgeInfo.color} text-white`}>
                              <span className="mr-1">{badgeInfo.icon}</span>
                              {badgeInfo.name}
                            </span>
                            <span className="text-sm text-gray-500 dark:text-gray-400">
                              Rank #{person.rank}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Donations */}
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          ₹{(person.donations || 0).toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          Total Raised
                        </div>
                      </div>
                    </div>

                    {/* Progress indicator for top 3 */}
                    {person.rank <= 3 && (
                      <div className="mt-3">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs text-gray-600 dark:text-gray-400">
                            Progress to next milestone
                          </span>
                          <span className="text-xs text-gray-600 dark:text-gray-400">
                            {Math.min(((person.donations % 5000) / 5000) * 100, 100).toFixed(0)}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              person.rank === 1 ? 'bg-yellow-400' :
                              person.rank === 2 ? 'bg-gray-400' : 'bg-amber-600'
                            }`}
                            style={{ width: `${Math.min(((person.donations % 5000) / 5000) * 100, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Motivation Section */}
        <div className="mt-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white text-center">
          <h3 className="text-xl font-bold mb-2">Keep Climbing! 🚀</h3>
          <p className="text-blue-100">
            Every donation counts. Keep pushing to reach the top of the leaderboard!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;