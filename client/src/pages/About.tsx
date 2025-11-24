import { Music, Heart, Sparkles, Target } from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function About() {
  return (
    <div className="min-h-screen bg-black pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold text-accent mb-6">About Us</h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            The first Funk Phonk record label from Azad Jammu & Kashmir, pioneering a new sound
          </p>
        </div>

        {/* Mission Section */}
        <Card className="bg-card/50 border-accent/30 p-8 md:p-12 mb-12 backdrop-blur-glass">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <Target className="w-8 h-8 text-accent" />
              <h2 className="text-3xl font-bold text-accent">Our Mission</h2>
            </div>
            <p className="text-lg text-white/80 leading-relaxed mb-4" data-testid="text-mission">
              The Azad Light Audio was founded with a singular vision: to bring the revolutionary sound of Funk Phonk
              to the world from the heart of Azad Jammu & Kashmir. We believe in the power of music to transcend
              boundaries and connect people across cultures.
            </p>
            <p className="text-lg text-white/80 leading-relaxed" data-testid="text-mission-2">
              As the region's first dedicated Funk Phonk label, we're committed to discovering, nurturing, and
              promoting exceptional talent that pushes the boundaries of this dynamic genre.
            </p>
          </div>
        </Card>

        {/* Values Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {[
            {
              icon: Music,
              title: 'Innovation',
              description: 'We champion artists who dare to experiment and create groundbreaking sounds that define the future of Funk Phonk.',
            },
            {
              icon: Heart,
              title: 'Community',
              description: 'Building a vibrant community of artists, producers, and fans who share a passion for authentic, boundary-pushing music.',
            },
            {
              icon: Sparkles,
              title: 'Quality',
              description: 'Every release represents our commitment to excellence, from production quality to artistic vision.',
            },
          ].map((value, i) => (
            <Card
              key={i}
              className="bg-black/50 border-accent/30 p-6 hover-elevate"
              data-testid={`card-${value.title.toLowerCase()}`}
            >
              <value.icon className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
              <p className="text-white/70">{value.description}</p>
            </Card>
          ))}
        </div>

        {/* Story Section */}
        <Card className="bg-gradient-to-br from-card/50 to-black/50 border-accent/30 p-8 md:p-12 backdrop-blur-glass">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-accent mb-6">Our Story</h2>
            <div className="space-y-4 text-white/80 leading-relaxed">
              <p data-testid="text-story-1">
                The Azad Light Audio emerged from a collective vision of music producers and artists who saw the
                untapped potential of Funk Phonk in the region. What started as informal collaboration sessions
                evolved into a full-fledged record label dedicated to this innovative genre.
              </p>
              <p data-testid="text-story-2">
                Named after the light that guides wanderers in darkness, "Azad Light" represents our mission to
                illuminate the path for artists navigating the music industry. We're more than a label—we're a
                movement, a family, and a platform for creative expression.
              </p>
              <p data-testid="text-story-3">
                Today, we're proud to represent a diverse roster of talented artists, each bringing their unique
                perspective to Funk Phonk. From our base in Azad Jammu & Kashmir, we're reaching audiences worldwide,
                proving that great music knows no boundaries.
              </p>
            </div>
          </div>
        </Card>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-xl text-white/80 mb-6">Interested in joining our label?</p>
          <a
            href="/submit"
            className="inline-block px-8 py-3 bg-accent text-black font-semibold rounded-md hover:bg-accent/90 transition-all hover-elevate"
            data-testid="link-submit-demo"
          >
            Submit Your Demo
          </a>
        </div>
      </div>
    </div>
  );
}
