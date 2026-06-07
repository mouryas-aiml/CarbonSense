// ─── Gamification.js ───────────────────────────────────────────────
// Carbon Sense: Smarter Sustainable Transportation
// Gamification features with badges, achievements, rankings, and progress tracking
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Gamification = () => {
  const [userStats, setUserStats] = useState({
    totalCO2Saved: 1250,
    monthlyScore: 85,
    rank: 'Sustainable Commuter',
    level: 7,
    xp: 3500,
    xpToNext: 5000,
    streak: 12,
  });

  const badges = [
    { id: 1, name: 'Green Traveller', description: 'Completed 50 sustainable trips', unlocked: true, progress: 50, target: 50 },
    { id: 2, name: 'Metro Champion', description: 'Used metro 30 times this month', unlocked: true, progress: 32, target: 30 },
    { id: 3, name: 'Carbon Saver', description: 'Saved 1000 kg CO₂ total', unlocked: true, progress: 1250, target: 1000 },
    { id: 4, name: 'Eco Commuter', description: 'Cycled 100 km total', unlocked: true, progress: 120, target: 100 },
    { id: 5, name: 'EV Advocate', description: 'Switched to electric vehicle', unlocked: false, progress: 0, target: 1 },
    { id: 6, name: 'Public Transport Hero', description: 'Used public transport 100 times', unlocked: false, progress: 67, target: 100 },
    { id: 7, name: 'Route Optimizer', description: 'Optimized 25 routes', unlocked: false, progress: 18, target: 25 },
    { id: 8, name: 'Streak Master', description: '30-day tracking streak', unlocked: false, progress: 12, target: 30 },
  ];

  const achievements = [
    { id: 1, title: 'First Step', description: 'Completed your first carbon tracking session', unlocked: true },
    { id: 2, title: 'Week Warrior', description: 'Tracked emissions for 7 consecutive days', unlocked: true },
    { id: 3, title: 'Month Milestone', description: 'Tracked emissions for 30 days', unlocked: true },
    { id: 4, title: 'Route Master', description: 'Found 10 optimized routes', unlocked: false },
    { id: 5, title: 'Sustainability Star', description: 'Achieved 90+ monthly score', unlocked: false },
    { id: 6, title: 'Community Leader', description: 'Top 10 in regional rankings', unlocked: false },
  ];

  const leaderboard = [
    { rank: 1, name: 'Priya S.', score: 98, co2Saved: 2450, badge: 'gold' },
    { rank: 2, name: 'Rahul K.', score: 95, co2Saved: 2100, badge: 'silver' },
    { rank: 3, name: 'Anita M.', score: 93, co2Saved: 1950, badge: 'bronze' },
    { rank: 4, name: 'Vikram P.', score: 91, co2Saved: 1800, badge: '' },
    { rank: 5, name: 'You', score: userStats.monthlyScore, co2Saved: userStats.totalCO2Saved, badge: 'star', isUser: true },
    { rank: 6, name: 'Sneha R.', score: 88, co2Saved: 1650, badge: '' },
    { rank: 7, name: 'Arjun T.', score: 86, co2Saved: 1520, badge: '' },
    { rank: 8, name: 'Kavita N.', score: 84, co2Saved: 1400, badge: '' },
  ];

  const ranks = [
    { name: 'Carbon Novice', minScore: 0, color: '#9ca3af' },
    { name: 'Eco Beginner', minScore: 30, color: '#22c55e' },
    { name: 'Green Commuter', minScore: 50, color: '#3b82f6' },
    { name: 'Sustainable Traveler', minScore: 70, color: '#8b5cf6' },
    { name: 'Sustainable Commuter', minScore: 85, color: '#f59e0b' },
    { name: 'Carbon Champion', minScore: 95, color: '#ef4444' },
  ];

  // Badge icon renderer
  function LeaderboardBadge({ badge }) {
    const badges = {
      gold: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="8" r="7"/>
          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
        </svg>
      ),
      silver: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="8" r="7"/>
          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
        </svg>
      ),
      bronze: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="8" r="7"/>
          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
        </svg>
      ),
      star: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ),
    };
    return badges[badge] || null;
  }

  const currentRank = ranks.find(r => userStats.monthlyScore >= r.minScore) || ranks[0];
  const nextRank = ranks.find(r => r.minScore > userStats.monthlyScore);

  return (
    <div className="gamification">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="gamification-container"
      >
        <div className="gamification-header">
          <h2>Sustainability Gamification</h2>
          <p>Earn badges, track achievements, and climb the sustainability leaderboard</p>
        </div>

        {/* User Stats Overview */}
        <div className="stats-overview">
          <div className="stat-card main-stat">
            <div className="stat-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="7"/>
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-label">Your Rank</span>
              <span className="stat-value" style={{ color: currentRank.color }}>{userStats.rank}</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 3v18h18"/>
                <path d="M18 17V9"/>
                <path d="M13 17V5"/>
                <path d="M8 17v-3"/>
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-label">Monthly Score</span>
              <span className="stat-value">{userStats.monthlyScore}/100</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2a10 10 0 1 0 10 10H12V2z"/>
                <path d="M12 12 2.1 12a10 10 0 0 0 9.9 10"/>
                <path d="M12 12 12 2.1a10 10 0 0 0 10 9.9"/>
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-label">CO₂ Saved</span>
              <span className="stat-value">{userStats.totalCO2Saved.toLocaleString()} kg</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.5-1.5-.5-.5-1-1-1-1.5 0-1.5 1.5-2.5 2.5-2.5s2.5 1 2.5 2.5c0 .5-.5 1-1 1.5-.5 1-1 1.62-1 3 0 1.38.5 2 1 2.5s1.5 1 2.5 1 2.5-1 2.5-2.5c0-.5-.5-1-1-1.5-.5-1-1-1.62-1-3 0-1.38-.5-2-1-2.5s-1.5-1-2.5-1-2.5 1-2.5 2.5c0 .5.5 1 1 1.5.5 1 1 1.62 1 3 0 1.38-.5 2-1 2.5z"/>
                <path d="M12 2v2"/>
                <path d="M12 20v2"/>
                <path d="m4.93 4.93 1.41 1.41"/>
                <path d="m17.66 17.66 1.41 1.41"/>
                <path d="M2 12h2"/>
                <path d="M20 12h2"/>
                <path d="m6.34 17.66-1.41 1.41"/>
                <path d="m19.07 4.93-1.41 1.41"/>
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-label">Current Streak</span>
              <span className="stat-value">{userStats.streak} days</span>
            </div>
          </div>
        </div>

        {/* Level Progress */}
        <div className="level-section">
          <h3>Level Progress</h3>
          <div className="level-info">
            <span className="level-number">Level {userStats.level}</span>
            <span className="level-xp">{userStats.xp.toLocaleString()} / {userStats.xpToNext.toLocaleString()} XP</span>
          </div>
          <div className="progress-bar">
            <motion.div
              className="progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${(userStats.xp / userStats.xpToNext) * 100}%` }}
              transition={{ duration: 1 }}
            />
          </div>
          {nextRank && (
            <p className="next-rank-hint">
              Next rank: <span style={{ color: nextRank.color }}>{nextRank.name}</span> at {nextRank.minScore} points
            </p>
          )}
        </div>

        {/* Badges Section */}
        <div className="badges-section">
          <h3>Badges</h3>
          <div className="badges-grid">
            {badges.map((badge) => (
              <motion.div
                key={badge.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`badge-card ${badge.unlocked ? 'unlocked' : 'locked'}`}
              >
                <div className="badge-icon">{badge.icon}</div>
                <span className="badge-name">{badge.name}</span>
                <span className="badge-desc">{badge.description}</span>
                {!badge.unlocked && (
                  <div className="badge-progress">
                    <div className="progress-bar-small">
                      <div
                        className="progress-fill-small"
                        style={{ width: `${(badge.progress / badge.target) * 100}%` }}
                      />
                    </div>
                    <span className="progress-text">{badge.progress}/{badge.target}</span>
                  </div>
                )}
                {badge.unlocked && (
                  <div className="badge-status">✓ Unlocked</div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements Section */}
        <div className="achievements-section">
          <h3>Achievements</h3>
          <div className="achievements-grid">
            {achievements.map((achievement) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: achievement.id * 0.1 }}
                className={`achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}`}
              >
                <div className="achievement-icon">{achievement.icon}</div>
                <div className="achievement-info">
                  <span className="achievement-title">{achievement.title}</span>
                  <span className="achievement-desc">{achievement.description}</span>
                </div>
                {achievement.unlocked && (
                  <div className="achievement-check">✓</div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="leaderboard-section">
          <h3>Regional Leaderboard</h3>
          <div className="leaderboard-list">
            {leaderboard.map((user, index) => (
              <motion.div
                key={user.rank}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`leaderboard-item ${user.isUser ? 'user' : ''}`}
              >
                <div className="rank-number">
                  {user.rank}
                </div>
                <div className="user-info">
                  <span className="user-name">{user.name}</span>
                  {user.badge && <span className="user-badge"><LeaderboardBadge badge={user.badge} /></span>}
                </div>
                <div className="user-stats">
                  <span className="user-score">{user.score} pts</span>
                  <span className="user-co2">{user.co2Saved.toLocaleString()} kg</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Monthly Challenges */}
        <div className="challenges-section">
          <h3>Monthly Challenges</h3>
          <div className="challenges-grid">
            <div className="challenge-card active">
              <div className="challenge-header">
                <span className="challenge-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M8 2v2"/>
                    <path d="M16 2v2"/>
                    <rect x="3" y="4" width="18" height="16" rx="2"/>
                    <path d="M3 10h18"/>
                    <circle cx="8" cy="14" r="1.5"/>
                    <circle cx="16" cy="14" r="1.5"/>
                  </svg>
                </span>
                <span className="challenge-title">Public Transport Week</span>
              </div>
              <p className="challenge-desc">Use public transport for all trips this week</p>
              <div className="challenge-progress">
                <div className="progress-bar-small">
                  <div className="progress-fill-small" style={{ width: '57%' }} />
                </div>
                <span className="progress-text">4/7 days</span>
              </div>
              <div className="challenge-reward">Reward: +50 XP, Public Transport Hero badge</div>
            </div>
            <div className="challenge-card">
              <div className="challenge-header">
                <span className="challenge-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="5.5" cy="17.5" r="3.5"/>
                    <circle cx="18.5" cy="17.5" r="3.5"/>
                    <path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
                    <path d="M5.5 14h9l1-4h-9l-1 4z"/>
                    <path d="M9 20h6"/>
                  </svg>
                </span>
                <span className="challenge-title">Cycle to Work</span>
              </div>
              <p className="challenge-desc">Cycle to work at least 3 times this month</p>
              <div className="challenge-progress">
                <div className="progress-bar-small">
                  <div className="progress-fill-small" style={{ width: '33%' }} />
                </div>
                <span className="progress-text">1/3 times</span>
              </div>
              <div className="challenge-reward">Reward: +30 XP, Eco Commuter badge</div>
            </div>
            <div className="challenge-card">
              <div className="challenge-header">
                <span className="challenge-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                    <path d="M2 12h20"/>
                  </svg>
                </span>
                <span className="challenge-title">Route Explorer</span>
              </div>
              <p className="challenge-desc">Try 5 different optimized routes</p>
              <div className="challenge-progress">
                <div className="progress-bar-small">
                  <div className="progress-fill-small" style={{ width: '40%' }} />
                </div>
                <span className="progress-text">2/5 routes</span>
              </div>
              <div className="challenge-reward">Reward: +40 XP, Route Master badge</div>
            </div>
          </div>
        </div>
      </motion.div>

      <style jsx>{`
        .gamification {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
        }

        .gamification-container {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          padding: 2rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .gamification-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .gamification-header h2 {
          font-size: 2rem;
          color: #fff;
          margin-bottom: 0.5rem;
        }

        .gamification-header p {
          color: rgba(255, 255, 255, 0.7);
          font-size: 1rem;
        }

        .stats-overview {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .stat-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .stat-card.main-stat {
          background: linear-gradient(135deg, rgba(74, 222, 128, 0.1) 0%, rgba(34, 197, 94, 0.1) 100%);
          border-color: rgba(74, 222, 128, 0.3);
        }

        .stat-icon {
          font-size: 2.5rem;
        }

        .stat-info {
          display: flex;
          flex-direction: column;
        }

        .stat-label {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.85rem;
          margin-bottom: 0.3rem;
        }

        .stat-value {
          color: #fff;
          font-weight: 700;
          font-size: 1.3rem;
        }

        .level-section {
          margin-bottom: 2rem;
        }

        .level-section h3 {
          color: #fff;
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }

        .level-info {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.8rem;
        }

        .level-number {
          color: #fff;
          font-weight: 700;
          font-size: 1.1rem;
        }

        .level-xp {
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.95rem;
        }

        .progress-bar {
          width: 100%;
          height: 12px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 6px;
          overflow: hidden;
          margin-bottom: 0.5rem;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #4ade80 0%, #22c55e 100%);
          border-radius: 6px;
        }

        .next-rank-hint {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.85rem;
        }

        .badges-section {
          margin-bottom: 2rem;
        }

        .badges-section h3 {
          color: #fff;
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }

        .badges-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 1rem;
        }

        .badge-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 1.5rem;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .badge-card.unlocked {
          background: rgba(74, 222, 128, 0.1);
          border-color: rgba(74, 222, 128, 0.3);
        }

        .badge-card.locked {
          opacity: 0.6;
        }

        .badge-icon {
          font-size: 3rem;
          margin-bottom: 0.8rem;
        }

        .badge-name {
          display: block;
          color: #fff;
          font-weight: 600;
          margin-bottom: 0.5rem;
          font-size: 1rem;
        }

        .badge-desc {
          display: block;
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.85rem;
          margin-bottom: 1rem;
          line-height: 1.4;
        }

        .badge-progress {
          margin-bottom: 0.5rem;
        }

        .progress-bar-small {
          width: 100%;
          height: 6px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
          overflow: hidden;
          margin-bottom: 0.3rem;
        }

        .progress-fill-small {
          height: 100%;
          background: linear-gradient(90deg, #4ade80 0%, #22c55e 100%);
          border-radius: 3px;
        }

        .progress-text {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.75rem;
        }

        .badge-status {
          color: #4ade80;
          font-weight: 600;
          font-size: 0.85rem;
        }

        .achievements-section {
          margin-bottom: 2rem;
        }

        .achievements-section h3 {
          color: #fff;
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }

        .achievements-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1rem;
        }

        .achievement-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 1rem 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .achievement-card.unlocked {
          background: rgba(74, 222, 128, 0.1);
          border-color: rgba(74, 222, 128, 0.3);
        }

        .achievement-card.locked {
          opacity: 0.5;
        }

        .achievement-icon {
          font-size: 2rem;
        }

        .achievement-info {
          flex: 1;
        }

        .achievement-title {
          display: block;
          color: #fff;
          font-weight: 600;
          margin-bottom: 0.3rem;
          font-size: 1rem;
        }

        .achievement-desc {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.85rem;
        }

        .achievement-check {
          color: #4ade80;
          font-size: 1.5rem;
          font-weight: 700;
        }

        .leaderboard-section {
          margin-bottom: 2rem;
        }

        .leaderboard-section h3 {
          color: #fff;
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }

        .leaderboard-list {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }

        .leaderboard-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          padding: 1rem 1.5rem;
        }

        .leaderboard-item.user {
          background: rgba(74, 222, 128, 0.1);
          border-color: rgba(74, 222, 128, 0.3);
        }

        .rank-number {
          font-size: 1.5rem;
          width: 40px;
          text-align: center;
        }

        .user-info {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .user-name {
          color: #fff;
          font-weight: 600;
          font-size: 1rem;
        }

        .user-badge {
          font-size: 1.2rem;
        }

        .user-stats {
          display: flex;
          gap: 1.5rem;
          text-align: right;
        }

        .user-score {
          display: block;
          color: #fff;
          font-weight: 600;
          font-size: 0.95rem;
        }

        .user-co2 {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.8rem;
        }

        .challenges-section {
          margin-bottom: 2rem;
        }

        .challenges-section h3 {
          color: #fff;
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }

        .challenges-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1rem;
        }

        .challenge-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 1.5rem;
        }

        .challenge-card.active {
          background: rgba(74, 222, 128, 0.1);
          border-color: rgba(74, 222, 128, 0.3);
        }

        .challenge-header {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          margin-bottom: 0.8rem;
        }

        .challenge-icon {
          font-size: 2rem;
        }

        .challenge-title {
          color: #fff;
          font-weight: 600;
          font-size: 1rem;
        }

        .challenge-desc {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.9rem;
          margin-bottom: 1rem;
          line-height: 1.4;
        }

        .challenge-progress {
          margin-bottom: 0.8rem;
        }

        .challenge-reward {
          color: #4ade80;
          font-size: 0.85rem;
          font-weight: 600;
        }
      `}</style>
    </div>
  );
};

export default Gamification;
