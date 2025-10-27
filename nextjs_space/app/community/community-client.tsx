
'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Users, Trophy, UserPlus, MessageSquare, Award } from 'lucide-react';
import { toast } from 'sonner';

interface Friend {
  id: string;
  friend: {
    id: string;
    displayName: string;
    username: string;
    level: number;
    totalXp: number;
    currentStreak: number;
  };
}

interface LeaderboardUser {
  id: string;
  displayName: string;
  username: string;
  totalXp: number;
  level: number;
  currentStreak: number;
  rank: number;
}

export default function CommunityClient() {
  const { data: session } = useSession() || {};
  const [friends, setFriends] = useState<Friend[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);
  const [currentUserRank, setCurrentUserRank] = useState<number | null>(null);
  const [friendEmail, setFriendEmail] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [friendsRes, leaderboardRes] = await Promise.all([
        fetch('/api/friends'),
        fetch('/api/leaderboard?type=all_time&limit=50')
      ]);

      const friendsData = await friendsRes.json();
      const leaderboardData = await leaderboardRes.json();

      setFriends(friendsData.friends || []);
      setLeaderboard(leaderboardData.leaderboard?.topUsers || []);
      setCurrentUserRank(leaderboardData.leaderboard?.currentUserRank);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to load community data');
      setLoading(false);
    }
  };

  const addFriend = async () => {
    if (!friendEmail.trim()) {
      toast.error('Please enter an email address');
      return;
    }

    try {
      const response = await fetch('/api/friends', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ friendEmail })
      });

      if (response.ok) {
        toast.success('Friend added!');
        setFriendEmail('');
        loadData();
      } else {
        const data = await response.json();
        toast.error(data.error || 'Failed to add friend');
      }
    } catch (error) {
      toast.error('Failed to add friend');
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 max-w-6xl">
      <h1 className="text-4xl font-bold mb-8 gradient-text">Community</h1>

      <Tabs defaultValue="leaderboard" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="leaderboard">
            <Trophy className="w-4 h-4 mr-2" />
            Leaderboard
          </TabsTrigger>
          <TabsTrigger value="friends">
            <Users className="w-4 h-4 mr-2" />
            Friends
          </TabsTrigger>
        </TabsList>

        <TabsContent value="leaderboard" className="space-y-6">
          {currentUserRank && (
            <Card className="glass-card border-cyber-blue/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-cyber-blue" />
                  Your Ranking
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold gradient-text">#{currentUserRank}</span>
                  <span className="text-muted-foreground">
                    {currentUserRank <= 10 ? 'Top 10!' : currentUserRank <= 50 ? 'Top 50!' : 'Keep climbing!'}
                  </span>
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="glass-card border-cyber-blue/20">
            <CardHeader>
              <CardTitle>Global Leaderboard</CardTitle>
              <CardDescription>Top learners by Total XP</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {leaderboard.map((user) => (
                  <div
                    key={user.id}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      user.id === session?.user?.id
                        ? 'border-cyber-blue bg-cyber-blue/10'
                        : 'border-border'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-2xl font-bold text-muted-foreground w-8">
                        #{user.rank}
                      </span>
                      <div>
                        <p className="font-medium">{user.displayName || user.username}</p>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span>Level {user.level}</span>
                          <span>•</span>
                          <span>{user.currentStreak} day streak</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-cyber-blue">{user.totalXp.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">XP</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="friends" className="space-y-6">
          <Card className="glass-card border-cyber-purple/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserPlus className="w-5 h-5" />
                Add Friend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Input
                  placeholder="Enter friend's email"
                  value={friendEmail}
                  onChange={(e) => setFriendEmail(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addFriend()}
                />
                <Button onClick={addFriend} className="bg-cyber-purple">
                  Add
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-cyber-blue/20">
            <CardHeader>
              <CardTitle>Your Friends</CardTitle>
              <CardDescription>{friends.length} friends</CardDescription>
            </CardHeader>
            <CardContent>
              {friends.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  No friends yet. Add friends to compete and collaborate!
                </p>
              ) : (
                <div className="space-y-3">
                  {friends.map((friendship) => (
                    <div
                      key={friendship.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border"
                    >
                      <div>
                        <p className="font-medium">
                          {friendship.friend.displayName || friendship.friend.username}
                        </p>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span>Level {friendship.friend.level}</span>
                          <span>•</span>
                          <span>{friendship.friend.currentStreak} day streak</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-cyber-blue">
                          {friendship.friend.totalXp.toLocaleString()}
                        </p>
                        <p className="text-sm text-muted-foreground">XP</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
