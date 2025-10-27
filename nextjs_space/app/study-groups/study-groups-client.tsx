
'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Users, Plus, Lock, Globe } from 'lucide-react';
import { toast } from 'sonner';

interface StudyGroup {
  id: string;
  name: string;
  description: string;
  isPrivate: boolean;
  maxMembers: number;
  owner: {
    displayName: string;
    username: string;
  };
  members: any[];
  _count: {
    members: number;
  };
}

export default function StudyGroupsClient() {
  const { data: session } = useSession() || {};
  const [groups, setGroups] = useState<StudyGroup[]>([]);
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupDescription, setNewGroupDescription] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isNewGroupOpen, setIsNewGroupOpen] = useState(false);

  useEffect(() => {
    loadGroups();
  }, []);

  const loadGroups = async () => {
    try {
      const response = await fetch('/api/study-groups');
      const data = await response.json();
      setGroups(data.groups || []);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to load study groups');
      setLoading(false);
    }
  };

  const createGroup = async () => {
    if (!newGroupName.trim() || !newGroupDescription.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      const response = await fetch('/api/study-groups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newGroupName,
          description: newGroupDescription,
          isPrivate,
          maxMembers: 50
        })
      });

      if (response.ok) {
        toast.success('Study group created!');
        setNewGroupName('');
        setNewGroupDescription('');
        setIsPrivate(false);
        setIsNewGroupOpen(false);
        loadGroups();
      } else {
        toast.error('Failed to create group');
      }
    } catch (error) {
      toast.error('Failed to create group');
    }
  };

  const joinGroup = async (groupId: string) => {
    try {
      const response = await fetch(`/api/study-groups/${groupId}/join`, {
        method: 'POST'
      });

      if (response.ok) {
        toast.success('Joined study group!');
        loadGroups();
      } else {
        const data = await response.json();
        toast.error(data.error || 'Failed to join group');
      }
    } catch (error) {
      toast.error('Failed to join group');
    }
  };

  const isUserMember = (group: StudyGroup) => {
    return group.members.some((m: any) => m.userId === session?.user?.id);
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
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold gradient-text">Study Groups</h1>
        <Dialog open={isNewGroupOpen} onOpenChange={setIsNewGroupOpen}>
          <DialogTrigger asChild>
            <Button className="bg-cyber-blue">
              <Plus className="w-4 h-4 mr-2" />
              Create Group
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Study Group</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input
                placeholder="Group Name"
                value={newGroupName}
                onChange={(e) => setNewGroupName(e.target.value)}
              />
              <Textarea
                placeholder="Group Description"
                value={newGroupDescription}
                onChange={(e) => setNewGroupDescription(e.target.value)}
                rows={4}
              />
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="private"
                  checked={isPrivate}
                  onChange={(e) => setIsPrivate(e.target.checked)}
                  className="w-4 h-4"
                />
                <label htmlFor="private" className="text-sm">
                  Make this group private
                </label>
              </div>
              <Button onClick={createGroup} className="w-full bg-cyber-blue">
                Create Group
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {groups.length === 0 ? (
          <Card className="glass-card border-cyber-blue/20 col-span-2">
            <CardContent className="py-12 text-center">
              <Users className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">
                No study groups yet. Create the first one!
              </p>
            </CardContent>
          </Card>
        ) : (
          groups.map((group) => (
            <Card key={group.id} className="glass-card border-cyber-blue/20 hover:border-cyber-blue/50 transition-all">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {group.isPrivate ? (
                        <Badge variant="outline">
                          <Lock className="w-3 h-3 mr-1" />
                          Private
                        </Badge>
                      ) : (
                        <Badge variant="outline">
                          <Globe className="w-3 h-3 mr-1" />
                          Public
                        </Badge>
                      )}
                    </div>
                    <CardTitle>{group.name}</CardTitle>
                    <CardDescription className="mt-2">
                      {group.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">
                    <p>Created by {group.owner.displayName || group.owner.username}</p>
                    <p className="flex items-center gap-1 mt-1">
                      <Users className="w-3 h-3" />
                      {group._count.members} / {group.maxMembers} members
                    </p>
                  </div>
                  {!isUserMember(group) && (
                    <Button
                      onClick={() => joinGroup(group.id)}
                      size="sm"
                      className="bg-cyber-blue"
                      disabled={group._count.members >= group.maxMembers}
                    >
                      Join
                    </Button>
                  )}
                  {isUserMember(group) && (
                    <Badge className="bg-green-500">Member</Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
