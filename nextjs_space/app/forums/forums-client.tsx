
'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { MessageSquare, Plus, Pin, Eye, Clock } from 'lucide-react';
import { toast } from 'sonner';

interface ForumPost {
  id: string;
  title: string;
  content: string;
  isPinned: boolean;
  viewCount: number;
  createdAt: string;
  user: {
    displayName: string;
    username: string;
    level: number;
  };
  replies: any[];
}

export default function ForumsClient() {
  const { data: session } = useSession() || {};
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [selectedPost, setSelectedPost] = useState<ForumPost | null>(null);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [replyContent, setReplyContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [isNewPostOpen, setIsNewPostOpen] = useState(false);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const response = await fetch('/api/forums');
      const data = await response.json();
      setPosts(data.posts || []);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to load forum posts');
      setLoading(false);
    }
  };

  const createPost = async () => {
    if (!newPostTitle.trim() || !newPostContent.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      const response = await fetch('/api/forums', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          domainId: 'general',
          title: newPostTitle,
          content: newPostContent
        })
      });

      if (response.ok) {
        toast.success('Post created!');
        setNewPostTitle('');
        setNewPostContent('');
        setIsNewPostOpen(false);
        loadPosts();
      } else {
        toast.error('Failed to create post');
      }
    } catch (error) {
      toast.error('Failed to create post');
    }
  };

  const addReply = async (postId: string) => {
    if (!replyContent.trim()) {
      toast.error('Please enter a reply');
      return;
    }

    try {
      const response = await fetch(`/api/forums/${postId}/replies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: replyContent })
      });

      if (response.ok) {
        toast.success('Reply added!');
        setReplyContent('');
        loadPosts();
        if (selectedPost) {
          const updatedPost = posts.find(p => p.id === postId);
          if (updatedPost) setSelectedPost(updatedPost);
        }
      } else {
        toast.error('Failed to add reply');
      }
    } catch (error) {
      toast.error('Failed to add reply');
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (selectedPost) {
    return (
      <div className="container mx-auto py-8 max-w-4xl">
        <Button
          variant="outline"
          onClick={() => setSelectedPost(null)}
          className="mb-4"
        >
          ← Back to Forums
        </Button>

        <Card className="glass-card border-cyber-blue/30">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                {selectedPost.isPinned && (
                  <Badge className="mb-2 bg-cyber-blue">
                    <Pin className="w-3 h-3 mr-1" />
                    Pinned
                  </Badge>
                )}
                <CardTitle>{selectedPost.title}</CardTitle>
                <CardDescription>
                  by {selectedPost.user.displayName || selectedPost.user.username} •
                  Level {selectedPost.user.level} •
                  {new Date(selectedPost.createdAt).toLocaleDateString()}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="mb-6 whitespace-pre-wrap">{selectedPost.content}</p>

            <div className="border-t pt-6 space-y-4">
              <h3 className="font-semibold text-lg">
                {selectedPost.replies.length} Replies
              </h3>

              {selectedPost.replies.map((reply: any) => (
                <div key={reply.id} className="p-4 rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-medium">
                      {reply.user.displayName || reply.user.username}
                    </span>
                    <Badge variant="outline">Level {reply.user.level}</Badge>
                    <span className="text-sm text-muted-foreground">
                      {new Date(reply.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm whitespace-pre-wrap">{reply.content}</p>
                </div>
              ))}

              <div className="space-y-2 pt-4">
                <Textarea
                  placeholder="Write a reply..."
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  rows={3}
                />
                <Button onClick={() => addReply(selectedPost.id)} className="bg-cyber-blue">
                  Post Reply
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 max-w-6xl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold gradient-text">Discussion Forums</h1>
        <Dialog open={isNewPostOpen} onOpenChange={setIsNewPostOpen}>
          <DialogTrigger asChild>
            <Button className="bg-cyber-blue">
              <Plus className="w-4 h-4 mr-2" />
              New Post
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Post</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input
                placeholder="Post Title"
                value={newPostTitle}
                onChange={(e) => setNewPostTitle(e.target.value)}
              />
              <Textarea
                placeholder="What's on your mind?"
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                rows={5}
              />
              <Button onClick={createPost} className="w-full bg-cyber-blue">
                Create Post
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-4">
        {posts.length === 0 ? (
          <Card className="glass-card border-cyber-blue/20">
            <CardContent className="py-12 text-center">
              <MessageSquare className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">
                No posts yet. Be the first to start a discussion!
              </p>
            </CardContent>
          </Card>
        ) : (
          posts.map((post) => (
            <Card
              key={post.id}
              className="glass-card border-cyber-blue/20 hover:border-cyber-blue/50 transition-all cursor-pointer"
              onClick={() => setSelectedPost(post)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    {post.isPinned && (
                      <Badge className="mb-2 bg-cyber-blue">
                        <Pin className="w-3 h-3 mr-1" />
                        Pinned
                      </Badge>
                    )}
                    <CardTitle className="hover:text-cyber-blue transition-colors">
                      {post.title}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-3 mt-2">
                      <span>
                        {post.user.displayName || post.user.username} • Level {post.user.level}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageSquare className="w-3 h-3" />
                        {post.replies.length}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {post.viewCount}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(post.createdAt).toLocaleDateString()}
                      </span>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
