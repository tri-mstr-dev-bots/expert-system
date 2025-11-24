import { Shield, Lock, Eye, FileText } from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-black pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-accent mb-4">Privacy Policy</h1>
          <p className="text-white/60">Last updated: {new Date().toLocaleDateString()}</p>
        </div>

        <Card className="bg-card/50 border-accent/30 p-8 md:p-12 backdrop-blur-glass space-y-8">
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold text-accent">Information We Collect</h2>
            </div>
            <p className="text-white/70 leading-relaxed mb-4">
              At The Azad Light Audio, we collect information that you provide directly to us, including:
            </p>
            <ul className="list-disc list-inside space-y-2 text-white/70 ml-4">
              <li>Name and email address when you create an account</li>
              <li>Profile information and artist details</li>
              <li>Music submissions and related metadata</li>
              <li>Communication preferences and correspondence</li>
            </ul>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <Lock className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold text-accent">How We Use Your Information</h2>
            </div>
            <p className="text-white/70 leading-relaxed mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-white/70 ml-4">
              <li>Provide, maintain, and improve our services</li>
              <li>Process and manage music submissions</li>
              <li>Send you updates about your submissions and releases</li>
              <li>Respond to your inquiries and provide customer support</li>
              <li>Analyze usage patterns and improve user experience</li>
            </ul>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <Eye className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold text-accent">Information Sharing</h2>
            </div>
            <p className="text-white/70 leading-relaxed">
              We do not sell, trade, or otherwise transfer your personal information to third parties without your consent,
              except as necessary to provide our services or as required by law. We may share your information with:
            </p>
            <ul className="list-disc list-inside space-y-2 text-white/70 ml-4 mt-4">
              <li>Music distribution partners (with your consent)</li>
              <li>Analytics providers to improve our services</li>
              <li>Legal authorities when required by law</li>
            </ul>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold text-accent">Your Rights</h2>
            </div>
            <p className="text-white/70 leading-relaxed">
              You have the right to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-white/70 ml-4 mt-4">
              <li>Access, update, or delete your personal information</li>
              <li>Opt-out of marketing communications</li>
              <li>Request a copy of your data</li>
              <li>Object to certain data processing activities</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">Contact Us</h2>
            <p className="text-white/70 leading-relaxed">
              If you have any questions about this Privacy Policy, please contact us at:{' '}
              <a href="mailto:privacy@azadlightaudio.com" className="text-accent hover:text-accent/80">
                privacy@azadlightaudio.com
              </a>
            </p>
          </section>
        </Card>
      </div>
    </div>
  );
}
