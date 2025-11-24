import { Link } from 'wouter';
import { Home, Music, Users, FileText, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black pt-24 pb-20 flex items-center">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          {/* 404 Display */}
          <div className="mb-8">
            <h1 className="text-9xl font-bold text-accent mb-4 drop-shadow-[0_0_50px_rgba(255,215,0,0.5)]">
              404
            </h1>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Page Not Found
            </h2>
            <p className="text-xl text-white/70 mb-8">
              The page you're looking for doesn't exist or has been moved.
            </p>
          </div>

          {/* Quick Links */}
          <Card className="bg-card/50 border-accent/30 p-8 backdrop-blur-glass mb-8">
            <h3 className="text-xl font-bold text-accent mb-6">Try these instead:</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <Button
                variant="outline"
                className="w-full border-accent/50 text-white hover:bg-accent hover:text-black justify-start"
                asChild
              >
                <Link href="/" data-testid="button-404-home">
                  <Home className="w-5 h-5 mr-3" />
                  Home Page
                </Link>
              </Button>
              <Button
                variant="outline"
                className="w-full border-accent/50 text-white hover:bg-accent hover:text-black justify-start"
                asChild
              >
                <Link href="/releases" data-testid="button-404-releases">
                  <Music className="w-5 h-5 mr-3" />
                  Browse Releases
                </Link>
              </Button>
              <Button
                variant="outline"
                className="w-full border-accent/50 text-white hover:bg-accent hover:text-black justify-start"
                asChild
              >
                <Link href="/artists" data-testid="button-404-artists">
                  <Users className="w-5 h-5 mr-3" />
                  View Artists
                </Link>
              </Button>
              <Button
                variant="outline"
                className="w-full border-accent/50 text-white hover:bg-accent hover:text-black justify-start"
                asChild
              >
                <Link href="/submit" data-testid="button-404-submit">
                  <FileText className="w-5 h-5 mr-3" />
                  Submit Music
                </Link>
              </Button>
            </div>
          </Card>

          {/* Go Back Button */}
          <Button
            onClick={() => window.history.back()}
            className="bg-accent text-black hover:bg-accent/90"
            data-testid="button-go-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        </div>
      </div>
    </div>
  );
}
