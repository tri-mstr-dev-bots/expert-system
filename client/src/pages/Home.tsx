import { Music, Play, TrendingUp, Users, Disc } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import type { Stats, Release, Artist } from '@shared/schema';

export default function Home() {
  const { data: stats } = useQuery<Stats>({ queryKey: ['/api/stats'] });
  const { data: releases } = useQuery<Release[]>({ queryKey: ['/api/releases/featured'] });
  const { data: artists } = useQuery<Artist[]>({ queryKey: ['/api/artists/featured'] });

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden border-b-2 border-accent">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-60 z-10" />
        
        {/* Animated Background */}
        <div className="absolute inset-0">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-accent/30 to-transparent animate-pulse"
              style={{ animationDelay: `${i}s`, animationDuration: '3s' }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-20 text-center">
          <div className="space-y-6 max-w-4xl mx-auto">
            <h1 className="text-6xl md:text-8xl font-bold">
              <span className="block text-white">THE AZAD</span>
              <span className="block text-accent text-7xl md:text-9xl mt-2 drop-shadow-[0_0_50px_rgba(255,215,0,0.5)]">
                LIGHT AUDIO
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto">
              First Funk Phonk Record Label from Azad Jammu & Kashmir
            </p>
            <div className="flex flex-wrap gap-4 justify-center pt-8">
              <Link href="/releases" data-testid="link-explore-music">
                <Button size="lg" className="bg-accent text-black hover:bg-accent/90 hover-elevate">
                  <Play className="w-5 h-5 mr-2" />
                  Explore Music
                </Button>
              </Link>
              <Link href="/submit" data-testid="link-submit-music">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-accent text-accent hover:bg-accent hover:text-black hover-elevate"
                >
                  <Music className="w-5 h-5 mr-2" />
                  Submit Your Music
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-black to-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Users, label: 'Signed Artists', value: stats?.signedArtists || 0 },
              { icon: Disc, label: 'Music Releases', value: stats?.musicReleases || 0 },
              { icon: TrendingUp, label: 'Total Streams', value: (stats?.totalStreams || 0).toLocaleString() },
              { icon: Music, label: 'New Releases', value: stats?.newReleases || 0 },
            ].map((stat, i) => (
              <Card
                key={i}
                className="bg-card/50 backdrop-blur-glass border-accent/30 p-6 text-center hover-elevate"
                data-testid={`stat-${stat.label.toLowerCase().replace(' ', '-')}`}
              >
                <stat.icon className="w-10 h-10 text-accent mx-auto mb-3" />
                <div className="text-3xl font-bold text-accent mb-1" data-testid={`value-${stat.label.toLowerCase().replace(' ', '-')}`}>
                  {stat.value}
                </div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Releases */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-accent mb-4">Latest Releases</h2>
            <p className="text-white/60 text-lg">Discover the newest tracks from our label</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {releases?.slice(0, 3).map((release) => (
              <Card
                key={release.id}
                className="bg-black/50 border-accent/30 overflow-hidden hover-elevate group"
                data-testid={`release-${release.id}`}
              >
                <div className="aspect-square bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center group-hover:from-accent/30 group-hover:to-accent/10 transition-all">
                  <Music className="w-20 h-20 text-accent/50" />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-white mb-1" data-testid={`title-${release.id}`}>{release.title}</h3>
                  <p className="text-sm text-white/60 mb-3" data-testid={`artist-${release.id}`}>{release.artistName}</p>
                  <Button size="sm" className="w-full bg-accent text-black hover:bg-accent/90" data-testid={`button-play-${release.id}`}>
                    <Play className="w-4 h-4 mr-2" />
                    Play Now
                  </Button>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center">
            <Link href="/releases" data-testid="link-view-all-releases">
              <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-black">
                View All Releases
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Artists */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-accent mb-4">Our Artists</h2>
            <p className="text-white/60 text-lg">Meet the talented artists shaping our sound</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {artists?.slice(0, 4).map((artist) => (
              <Card
                key={artist.id}
                className="bg-card/50 border-accent/30 text-center hover-elevate group"
                data-testid={`artist-${artist.id}`}
              >
                <div className="aspect-square bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center group-hover:from-accent/30 group-hover:to-accent/10 transition-all">
                  <Users className="w-20 h-20 text-accent/50" />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-white mb-1" data-testid={`name-${artist.id}`}>{artist.name}</h3>
                  <p className="text-sm text-accent mb-2">{artist.genre}</p>
                  <p className="text-xs text-white/60">{artist.releases} Releases</p>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center">
            <Link href="/artists" data-testid="link-view-all-artists">
              <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-black">
                View All Artists
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-card to-black border-y-2 border-accent">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-accent mb-6">Ready to Join Us?</h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Submit your music and become part of the first Funk Phonk record label from AJK
          </p>
          <Link href="/submit" data-testid="link-submit-your-track">
            <Button size="lg" className="bg-accent text-black hover:bg-accent/90 hover-elevate">
              Submit Your Track
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
