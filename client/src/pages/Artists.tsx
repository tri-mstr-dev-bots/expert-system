import { useQuery } from '@tanstack/react-query';
import { Users, Music, ExternalLink } from 'lucide-react';
import { SiSpotify, SiInstagram, SiYoutube } from 'react-icons/si';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import type { Artist } from '@shared/schema';

export default function Artists() {
  const { data: artists, isLoading } = useQuery<Artist[]>({ 
    queryKey: ['/api/artists'] 
  });

  return (
    <div className="min-h-screen bg-black pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold text-accent mb-6">Our Artists</h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Meet the talented musicians shaping the Funk Phonk sound from Azad Jammu & Kashmir
          </p>
        </div>

        {/* Artists Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            // Loading Skeletons
            [...Array(6)].map((_, i) => (
              <Card key={i} className="bg-card/50 border-accent/30 overflow-hidden">
                <Skeleton className="aspect-square w-full bg-white/10" />
                <div className="p-6 space-y-3">
                  <Skeleton className="h-6 w-3/4 bg-white/10" />
                  <Skeleton className="h-4 w-1/2 bg-white/10" />
                  <Skeleton className="h-20 w-full bg-white/10" />
                </div>
              </Card>
            ))
          ) : artists && artists.length > 0 ? (
            artists.map((artist) => (
              <Card
                key={artist.id}
                className="bg-card/50 border-accent/30 overflow-hidden hover-elevate group"
                data-testid={`card-artist-${artist.id}`}
              >
                {/* Artist Image */}
                <div className="aspect-square bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center group-hover:from-accent/30 group-hover:to-accent/10 transition-all">
                  {artist.imageUrl ? (
                    <img
                      src={artist.imageUrl}
                      alt={artist.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Users className="w-24 h-24 text-accent/50" />
                  )}
                  {artist.featured && (
                    <Badge className="absolute top-4 right-4 bg-accent text-black" data-testid={`badge-featured-${artist.id}`}>
                      Featured
                    </Badge>
                  )}
                </div>

                {/* Artist Info */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-2" data-testid={`name-${artist.id}`}>
                    {artist.name}
                  </h3>
                  <Badge variant="outline" className="border-accent text-accent mb-3">
                    {artist.genre}
                  </Badge>

                  {artist.bio && (
                    <p className="text-sm text-white/70 mb-4 line-clamp-3" data-testid={`bio-${artist.id}`}>
                      {artist.bio}
                    </p>
                  )}

                  {/* Stats */}
                  <div className="flex gap-4 mb-4 text-sm">
                    <div className="flex items-center gap-1 text-white/60">
                      <Music className="w-4 h-4 text-accent" />
                      <span data-testid={`releases-${artist.id}`}>{artist.releases} Releases</span>
                    </div>
                    {artist.streams && artist.streams > 0 && (
                      <div className="flex items-center gap-1 text-white/60">
                        <ExternalLink className="w-4 h-4 text-accent" />
                        <span data-testid={`streams-${artist.id}`}>{artist.streams.toLocaleString()} Streams</span>
                      </div>
                    )}
                  </div>

                  {/* Social Links */}
                  <div className="flex gap-3 pt-4 border-t border-accent/20">
                    {artist.spotifyUrl && (
                      <a
                        href={artist.spotifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/60 hover:text-accent transition-colors"
                        data-testid={`link-spotify-${artist.id}`}
                      >
                        <SiSpotify className="w-5 h-5" />
                      </a>
                    )}
                    {artist.instagramUrl && (
                      <a
                        href={artist.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/60 hover:text-accent transition-colors"
                        data-testid={`link-instagram-${artist.id}`}
                      >
                        <SiInstagram className="w-5 h-5" />
                      </a>
                    )}
                    {artist.youtubeUrl && (
                      <a
                        href={artist.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/60 hover:text-accent transition-colors"
                        data-testid={`link-youtube-${artist.id}`}
                      >
                        <SiYoutube className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <Users className="w-20 h-20 text-accent/30 mx-auto mb-4" />
              <p className="text-xl text-white/60">No artists found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
