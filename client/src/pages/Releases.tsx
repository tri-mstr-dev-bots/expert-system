import { useQuery } from '@tanstack/react-query';
import { Music, Play, Calendar, User, ExternalLink } from 'lucide-react';
import { SiSpotify, SiApplemusic } from 'react-icons/si';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import type { Release } from '@shared/schema';
import { useState } from 'react';

export default function Releases() {
  const { data: releases, isLoading } = useQuery<Release[]>({ 
    queryKey: ['/api/releases'] 
  });
  const [playingId, setPlayingId] = useState<string | null>(null);

  const handlePlay = (releaseId: string) => {
    setPlayingId(playingId === releaseId ? null : releaseId);
  };

  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-black pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold text-accent mb-6">Releases</h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Explore our catalog of cutting-edge Funk Phonk tracks
          </p>
        </div>

        {/* Releases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            // Loading Skeletons
            [...Array(6)].map((_, i) => (
              <Card key={i} className="bg-card/50 border-accent/30 overflow-hidden">
                <Skeleton className="aspect-square w-full bg-white/10" />
                <div className="p-6 space-y-3">
                  <Skeleton className="h-6 w-3/4 bg-white/10" />
                  <Skeleton className="h-4 w-1/2 bg-white/10" />
                  <Skeleton className="h-10 w-full bg-white/10" />
                </div>
              </Card>
            ))
          ) : releases && releases.length > 0 ? (
            releases.map((release) => (
              <Card
                key={release.id}
                className="bg-card/50 border-accent/30 overflow-hidden hover-elevate group"
                data-testid={`card-release-${release.id}`}
              >
                {/* Cover Art */}
                <div className="aspect-square bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center group-hover:from-accent/30 group-hover:to-accent/10 transition-all relative">
                  {release.coverArt ? (
                    <img
                      src={release.coverArt}
                      alt={release.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Music className="w-24 h-24 text-accent/50" />
                  )}
                  {release.featured && (
                    <Badge className="absolute top-4 right-4 bg-accent text-black" data-testid={`badge-featured-${release.id}`}>
                      New
                    </Badge>
                  )}
                  <Button
                    size="icon"
                    className="absolute bottom-4 right-4 bg-accent text-black hover:bg-accent/90 w-12 h-12 rounded-full shadow-glow opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => handlePlay(release.id)}
                    data-testid={`button-play-${release.id}`}
                  >
                    <Play className="w-6 h-6" fill={playingId === release.id ? "currentColor" : "none"} />
                  </Button>
                </div>

                {/* Release Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-1" data-testid={`title-${release.id}`}>
                    {release.title}
                  </h3>
                  <p className="text-accent mb-3 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span data-testid={`artist-${release.id}`}>{release.artistName}</span>
                  </p>

                  <div className="flex items-center gap-4 text-sm text-white/60 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span data-testid={`date-${release.id}`}>{formatDate(release.releaseDate)}</span>
                    </div>
                    <Badge variant="outline" className="border-accent/50 text-accent/80">
                      {release.genre}
                    </Badge>
                  </div>

                  {release.duration && (
                    <p className="text-sm text-white/60 mb-4" data-testid={`duration-${release.id}`}>
                      Duration: {release.duration}
                    </p>
                  )}

                  {release.streams && release.streams > 0 && (
                    <p className="text-sm text-white/60 mb-4" data-testid={`streams-${release.id}`}>
                      {release.streams.toLocaleString()} streams
                    </p>
                  )}

                  {/* External Links */}
                  <div className="flex gap-2 pt-4 border-t border-accent/20">
                    {release.spotifyUrl && (
                      <a
                        href={release.spotifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1"
                        data-testid={`link-spotify-${release.id}`}
                      >
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full border-accent/50 text-white hover:bg-accent hover:text-black"
                        >
                          <SiSpotify className="w-4 h-4 mr-2" />
                          Spotify
                        </Button>
                      </a>
                    )}
                    {release.appleMusicUrl && (
                      <a
                        href={release.appleMusicUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1"
                        data-testid={`link-apple-${release.id}`}
                      >
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full border-accent/50 text-white hover:bg-accent hover:text-black"
                        >
                          <SiApplemusic className="w-4 h-4 mr-2" />
                          Apple
                        </Button>
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <Music className="w-20 h-20 text-accent/30 mx-auto mb-4" />
              <p className="text-xl text-white/60">No releases available yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
