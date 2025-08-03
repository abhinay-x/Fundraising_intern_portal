import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Gift,
  Award,
  Star,
  Lock,
  Check,
  Trophy,
  Crown,
  Medal,
  Zap,
  Target,
  TrendingUp,
  Calendar
} from 'lucide-react';

const Rewards = () => {
  const { intern } = useApp();
  const [activeTab, setActiveTab] = useState('badges');

  const badges = [
    {
      id: 'bronze',
      name: 'Bronze Achiever',
      description: 'Raise your first ₹2,000',
      requirement: 2000,
      icon: '🥉',
      color: 'from-amber-600 to-yellow-600',
      textColor: 'text-amber-600',
      bgColor: 'bg-amber-100 dark:bg-amber-900/20',
      borderColor: 'border-amber-200 dark:border-amber-800'
    },
    {
      id: 'silver',
      name: 'Silver Champion',
      description: 'Reach ₹5,000 in donations',
      requirement: 5000,
      icon: '🥈',
      color: 'from-gray-400 to-gray-600',
      textColor: 'text-gray-500',
      bgColor: 'bg-gray-100 dark:bg-gray-700',
      borderColor: 'border-gray-200 dark:border-gray-600'
    },
    {
      id: 'gold',
      name: 'Gold Legend',
      description: 'Achieve ₹10,000 milestone',
      requirement: 10000,
      icon: '🥇',
      color: 'from-yellow-400 to-yellow-600',
      textColor: 'text-yellow-500',
      bgColor: 'bg-yellow-100 dark:bg-yellow-900/20',
      borderColor: 'border-yellow-200 dark:border-yellow-800'
    },
    {
      id: 'platinum',
      name: 'Platinum Elite',
      description: 'Reach the ultimate ₹15,000',
      requirement: 15000,
      icon: '💎',
      color: 'from-purple-500 to-indigo-600',
      textColor: 'text-purple-500',
      bgColor: 'bg-purple-100 dark:bg-purple-900/20',
      borderColor: 'border-purple-200 dark:border-purple-800'
    }
  ];

  const achievements = [
    {
      id: 'first_donation',
      name: 'First Steps',
      description: 'Receive your first donation',
      requirement: 1, // first donation
      icon: <Star className="h-6 w-6" />,
      color: 'text-blue-500',
      bgColor: 'bg-blue-100 dark:bg-blue-900/20',
      type: 'milestone'
    },
    {
      id: 'referral_master',
      name: 'Referral Master',
      description: 'Get 5 successful referrals',
      requirement: 5, // 5 referrals
      icon: <Award className="h-6 w-6" />,
      color: 'text-green-500',
      bgColor: 'bg-green-100 dark:bg-green-900/20',
      type: 'referral'
    },
    {
      id: 'speed_raiser',
      name: 'Speed Raiser',
      description: 'Raise ₹1,000 in a single day',
      requirement: 1000, // in one day
      icon: <Zap className="h-6 w-6" />,
      color: 'text-orange-500',
      bgColor: 'bg-orange-100 dark:bg-orange-900/20',
      type: 'speed'
    },
    {
      id: 'consistency_king',
      name: 'Consistency King',
      description: 'Raise funds for 30 consecutive days',
      requirement: 30, // consecutive days
      icon: <Calendar className="h-6 w-6" />,
      color: 'text-purple-500',
      bgColor: 'bg-purple-100 dark:bg-purple-900/20',
      type: 'consistency'
    },
    {
      id: 'top_performer',
      name: 'Top Performer',
      description: 'Reach top 3 in leaderboard',
      requirement: 3, // top 3 rank
      icon: <Trophy className="h-6 w-6" />,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-100 dark:bg-yellow-900/20',
      type: 'ranking'
    },
    {
      id: 'goal_crusher',
      name: 'Goal Crusher',
      description: 'Exceed your donation goal',
      requirement: 100, // 100% of goal
      icon: <Target className="h-6 w-6" />,
      color: 'text-red-500',
      bgColor: 'bg-red-100 dark:bg-red-900/20',
      type: 'goal'
    }
  ];

  const rewards = [
    {
      id: 'certificate',
      name: 'Digital Certificate',
      description: 'Personalized achievement certificate',
      requirement: 2000,
      icon: <Award className="h-8 w-8" />,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/10'
    },
    {
      id: 'tshirt',
      name: 'Branded T-Shirt',
      description: 'Exclusive FundRaise Portal merchandise',
      requirement: 5000,
      icon: <Gift className="h-8 w-8" />,
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-900/10'
    },
    {
      id: 'amazon_voucher',
      name: '₹500 Amazon Voucher',
      description: 'Shopping voucher for top achievers',
      requirement: 10000,
      icon: <Gift className="h-8 w-8" />,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50 dark:bg-orange-900/10'
    },
    {
      id: 'leadership_program',
      name: 'Leadership Program',
      description: 'Exclusive mentorship opportunity',
      requirement: 15000,
      icon: <Crown className="h-8 w-8" />,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50 dark:bg-purple-900/10'
    }
  ];

  const isUnlocked = (requirement, type = 'donation') => {
    if (!intern) return false;
    
    switch (type) {
      case 'donation':
        return (intern.totalDonations || 0) >= requirement;
      case 'referral':
        return 4 >= requirement; // Mock: 4 referrals
      case 'ranking':
        return (intern.rank || 999) <= requirement;
      case 'goal':
        return ((intern.totalDonations || 0) / (intern.donationGoal || 1)) * 100 >= requirement;
      default:
        return (intern.totalDonations || 0) >= requirement;
    }
  };

  const getProgressPercentage = (requirement, type = 'donation') => {
    if (!intern) return 0;
    
    switch (type) {
      case 'donation':
        return Math.min(((intern.totalDonations || 0) / requirement) * 100, 100);
      case 'referral':
        return Math.min((4 / requirement) * 100, 100); // Mock: 4 referrals
      case 'ranking':
        return (intern.rank || 999) <= requirement ? 100 : 0;
      case 'goal':
        return Math.min(((intern.totalDonations || 0) / (intern.donationGoal || 1)) * 100, 100);
      default:
        return Math.min(((intern.totalDonations || 0) / requirement) * 100, 100);
    }
  };

  if (!intern) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Gift className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading rewards...</p>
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
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl mb-4">
              <Gift className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Rewards & Achievements
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Unlock badges, achievements, and exclusive rewards as you fundraise
            </p>
          </div>
        </div>

        {/* Progress Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Your Progress</h2>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                ₹{(intern.totalDonations || 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Total Raised</div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {badges.map((badge) => {
              const unlocked = isUnlocked(badge.requirement);
              const progress = getProgressPercentage(badge.requirement);
              
              return (
                <div key={badge.id} className={`p-4 rounded-lg border-2 ${unlocked ? badge.borderColor : 'border-gray-200 dark:border-gray-700'} ${unlocked ? badge.bgColor : 'bg-gray-50 dark:bg-gray-700'}`}>
                  <div className="text-center">
                    <div className="text-2xl mb-2">{badge.icon}</div>
                    <div className={`text-sm font-medium ${unlocked ? badge.textColor : 'text-gray-500 dark:text-gray-400'}`}>
                      {badge.name}
                    </div>
                    {!unlocked && (
                      <div className="mt-2">
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                          <div 
                            className={`bg-gradient-to-r ${badge.color} h-2 rounded-full transition-all duration-500`}
                            style={{ width: `${progress}%` }}
                          ></div>
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          {progress.toFixed(0)}%
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="-mb-px flex justify-center space-x-8">
              {[
                { id: 'badges', label: 'Badges', icon: Medal },
                { id: 'achievements', label: 'Achievements', icon: Star },
                { id: 'rewards', label: 'Rewards', icon: Gift }
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                    activeTab === id
                      ? 'border-purple-500 text-purple-600 dark:text-purple-400'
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

        {/* Badges Tab */}
        {activeTab === 'badges' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {badges.map((badge) => {
              const unlocked = isUnlocked(badge.requirement);
              const progress = getProgressPercentage(badge.requirement);
              
              return (
                <div key={badge.id} className={`bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border-2 transition-all duration-200 hover:shadow-xl ${unlocked ? badge.borderColor : 'border-gray-200 dark:border-gray-700'}`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className={`text-4xl p-3 rounded-full ${unlocked ? badge.bgColor : 'bg-gray-100 dark:bg-gray-700'}`}>
                        {unlocked ? badge.icon : <Lock className="h-8 w-8 text-gray-400" />}
                      </div>
                      <div>
                        <h3 className={`text-lg font-semibold ${unlocked ? badge.textColor : 'text-gray-500 dark:text-gray-400'}`}>
                          {badge.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {badge.description}
                        </p>
                      </div>
                    </div>
                    {unlocked && (
                      <Check className="h-6 w-6 text-green-500" />
                    )}
                  </div>
                  
                  {!unlocked && (
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Progress</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          ₹{(intern.totalDonations || 0).toLocaleString()} / ₹{badge.requirement.toLocaleString()}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <div 
                          className={`bg-gradient-to-r ${badge.color} h-3 rounded-full transition-all duration-500`}
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                        ₹{(badge.requirement - (intern.totalDonations || 0)).toLocaleString()} remaining
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Achievements Tab */}
        {activeTab === 'achievements' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement) => {
              const unlocked = isUnlocked(achievement.requirement, achievement.type);
              const progress = getProgressPercentage(achievement.requirement, achievement.type);
              
              return (
                <div key={achievement.id} className={`bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border transition-all duration-200 hover:shadow-xl ${unlocked ? 'border-green-200 dark:border-green-800' : 'border-gray-200 dark:border-gray-700'}`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-full ${unlocked ? achievement.bgColor : 'bg-gray-100 dark:bg-gray-700'}`}>
                      {unlocked ? (
                        <div className={achievement.color}>
                          {achievement.icon}
                        </div>
                      ) : (
                        <Lock className="h-6 w-6 text-gray-400" />
                      )}
                    </div>
                    {unlocked && (
                      <Check className="h-6 w-6 text-green-500" />
                    )}
                  </div>
                  
                  <h3 className={`text-lg font-semibold mb-2 ${unlocked ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
                    {achievement.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {achievement.description}
                  </p>
                  
                  {!unlocked && (
                    <div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
                        <div 
                          className={`bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500`}
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {progress.toFixed(0)}% Complete
                      </p>
                    </div>
                  )}
                  
                  {unlocked && (
                    <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-3">
                      <p className="text-sm text-green-700 dark:text-green-300 font-medium">
                        🎉 Achievement Unlocked!
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Rewards Tab */}
        {activeTab === 'rewards' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {rewards.map((reward) => {
                const unlocked = isUnlocked(reward.requirement);
                const progress = getProgressPercentage(reward.requirement);
                
                return (
                  <div key={reward.id} className={`bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border-2 transition-all duration-200 hover:shadow-xl ${unlocked ? 'border-green-200 dark:border-green-800' : 'border-gray-200 dark:border-gray-700'}`}>
                    <div className="flex items-start space-x-4">
                      <div className={`p-4 rounded-xl ${unlocked ? reward.bgColor : 'bg-gray-50 dark:bg-gray-700'}`}>
                        {unlocked ? (
                          <div className={reward.color}>
                            {reward.icon}
                          </div>
                        ) : (
                          <Lock className="h-8 w-8 text-gray-400" />
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className={`text-lg font-semibold ${unlocked ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
                            {reward.name}
                          </h3>
                          {unlocked && (
                            <span className="bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200 text-xs font-medium px-2 py-1 rounded-full">
                              Unlocked
                            </span>
                          )}
                        </div>
                        
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                          {reward.description}
                        </p>
                        
                        <div className="mb-3">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              Required: ₹{reward.requirement.toLocaleString()}
                            </span>
                            <span className="text-sm font-medium text-gray-900 dark:text-white">
                              {progress.toFixed(0)}%
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div 
                              className={`bg-gradient-to-r ${unlocked ? 'from-green-500 to-emerald-600' : 'from-blue-500 to-purple-600'} h-2 rounded-full transition-all duration-500`}
                              style={{ width: `${progress}%` }}
                            ></div>
                          </div>
                        </div>
                        
                        {unlocked ? (
                          <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200">
                            Claim Reward
                          </button>
                        ) : (
                          <div className="text-xs text-gray-500 dark:text-gray-400">
                            ₹{(reward.requirement - (intern.totalDonations || 0)).toLocaleString()} more needed
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Upcoming Rewards */}
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 text-white">
              <h3 className="text-xl font-bold mb-2">🚀 Coming Soon!</h3>
              <p className="text-purple-100 mb-4">
                We're working on exciting new rewards including internship opportunities, 
                exclusive masterclasses, and premium merchandise!
              </p>
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span className="text-sm">Keep fundraising to unlock these exclusive rewards</span>
              </div>
            </div>
          </div>
        )}

        {/* Motivation Section */}
        <div className="mt-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white text-center">
          <h3 className="text-xl font-bold mb-2">Keep Going! 💪</h3>
          <p className="text-blue-100 mb-4">
            You're doing amazing work! Every donation brings you closer to unlocking exclusive rewards.
          </p>
          <div className="flex justify-center space-x-6 text-sm">
            <div>
              <div className="font-bold text-lg">
                {badges.filter(b => isUnlocked(b.requirement)).length}/{badges.length}
              </div>
              <div className="text-blue-200">Badges Earned</div>
            </div>
            <div>
              <div className="font-bold text-lg">
                {achievements.filter(a => isUnlocked(a.requirement, a.type)).length}/{achievements.length}
              </div>
              <div className="text-blue-200">Achievements</div>
            </div>
            <div>
              <div className="font-bold text-lg">
                {rewards.filter(r => isUnlocked(r.requirement)).length}/{rewards.length}
              </div>
              <div className="text-blue-200">Rewards Unlocked</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rewards;