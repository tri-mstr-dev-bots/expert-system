import { useQuery } from '@tanstack/react-query';
import { Users, Music, Upload, TrendingUp, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Stats, Submission } from '@shared/schema';

export default function Admin() {
  const { data: stats, isLoading: statsLoading } = useQuery<Stats>({ 
    queryKey: ['/api/stats'] 
  });
  const { data: submissions, isLoading: submissionsLoading } = useQuery<Submission[]>({ 
    queryKey: ['/api/submissions'] 
  });

  return (
    <div className="min-h-screen bg-black pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-accent mb-2">Admin Dashboard</h1>
          <p className="text-white/60">Manage your label operations</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
          {statsLoading ? (
            [...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-32 bg-white/10" />
            ))
          ) : (
            <>
              <Card className="bg-card/50 border-accent/30 p-6 backdrop-blur-glass hover-elevate" data-testid="card-stat-artists">
                <Users className="w-8 h-8 text-accent mb-2" />
                <div className="text-3xl font-bold text-white mb-1" data-testid="value-artists">
                  {stats?.signedArtists || 0}
                </div>
                <div className="text-sm text-white/60">Artists</div>
              </Card>

              <Card className="bg-card/50 border-accent/30 p-6 backdrop-blur-glass hover-elevate" data-testid="card-stat-releases">
                <Music className="w-8 h-8 text-accent mb-2" />
                <div className="text-3xl font-bold text-white mb-1" data-testid="value-releases">
                  {stats?.musicReleases || 0}
                </div>
                <div className="text-sm text-white/60">Releases</div>
              </Card>

              <Card className="bg-card/50 border-accent/30 p-6 backdrop-blur-glass hover-elevate" data-testid="card-stat-streams">
                <TrendingUp className="w-8 h-8 text-accent mb-2" />
                <div className="text-3xl font-bold text-white mb-1" data-testid="value-streams">
                  {(stats?.totalStreams || 0).toLocaleString()}
                </div>
                <div className="text-sm text-white/60">Streams</div>
              </Card>

              <Card className="bg-card/50 border-accent/30 p-6 backdrop-blur-glass hover-elevate" data-testid="card-stat-pending">
                <Upload className="w-8 h-8 text-accent mb-2" />
                <div className="text-3xl font-bold text-white mb-1" data-testid="value-pending">
                  {stats?.pendingSubmissions || 0}
                </div>
                <div className="text-sm text-white/60">Pending</div>
              </Card>
            </>
          )}
        </div>

        {/* Submissions Management */}
        <Card className="bg-card/50 border-accent/30 p-8 backdrop-blur-glass">
          <h2 className="text-2xl font-bold text-accent mb-6">Music Submissions</h2>

          <Tabs defaultValue="pending" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-black/50 mb-6">
              <TabsTrigger value="pending" data-testid="tab-pending">
                Pending
              </TabsTrigger>
              <TabsTrigger value="approved" data-testid="tab-approved">
                Approved
              </TabsTrigger>
              <TabsTrigger value="rejected" data-testid="tab-rejected">
                Rejected
              </TabsTrigger>
            </TabsList>

            <TabsContent value="pending" className="space-y-4">
              {submissionsLoading ? (
                [...Array(3)].map((_, i) => (
                  <Skeleton key={i} className="h-32 bg-white/10" />
                ))
              ) : submissions && submissions.filter(s => s.status === 'pending').length > 0 ? (
                submissions
                  .filter(s => s.status === 'pending')
                  .map((submission) => (
                    <Card
                      key={submission.id}
                      className="bg-black/50 border-accent/30 p-6 hover-elevate"
                      data-testid={`submission-${submission.id}`}
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-bold text-white" data-testid={`title-${submission.id}`}>
                              {submission.trackTitle}
                            </h3>
                            <Badge variant="outline" className="border-accent/50 text-accent">
                              {submission.genre}
                            </Badge>
                          </div>
                          <p className="text-white/70 mb-1" data-testid={`artist-${submission.id}`}>
                            Artist: {submission.artistName}
                          </p>
                          <p className="text-sm text-white/60" data-testid={`email-${submission.id}`}>
                            {submission.email}
                          </p>
                          {submission.message && (
                            <p className="text-sm text-white/60 mt-2 line-clamp-2" data-testid={`message-${submission.id}`}>
                              {submission.message}
                            </p>
                          )}
                          <div className="flex gap-2 mt-3">
                            {submission.soundcloudLink && (
                              <a
                                href={submission.soundcloudLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-accent hover:text-accent/80"
                                data-testid={`link-soundcloud-${submission.id}`}
                              >
                                SoundCloud →
                              </a>
                            )}
                            {submission.spotifyLink && (
                              <a
                                href={submission.spotifyLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-accent hover:text-accent/80"
                                data-testid={`link-spotify-${submission.id}`}
                              >
                                Spotify →
                              </a>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition-colors flex items-center gap-2"
                            data-testid={`button-approve-${submission.id}`}
                          >
                            <CheckCircle className="w-4 h-4" />
                            Approve
                          </button>
                          <button
                            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors flex items-center gap-2"
                            data-testid={`button-reject-${submission.id}`}
                          >
                            <XCircle className="w-4 h-4" />
                            Reject
                          </button>
                        </div>
                      </div>
                    </Card>
                  ))
              ) : (
                <div className="text-center py-12">
                  <Clock className="w-16 h-16 text-accent/30 mx-auto mb-4" />
                  <p className="text-white/60">No pending submissions</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="approved" className="text-center py-12">
              <CheckCircle className="w-16 h-16 text-accent/30 mx-auto mb-4" />
              <p className="text-white/60">No approved submissions yet</p>
            </TabsContent>

            <TabsContent value="rejected" className="text-center py-12">
              <XCircle className="w-16 h-16 text-accent/30 mx-auto mb-4" />
              <p className="text-white/60">No rejected submissions</p>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
}
