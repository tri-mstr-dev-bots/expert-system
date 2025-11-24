import { FileText, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function Terms() {
  return (
    <div className="min-h-screen bg-black pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-accent mb-4">Terms of Service</h1>
          <p className="text-white/60">Last updated: {new Date().toLocaleDateString()}</p>
        </div>

        <Card className="bg-card/50 border-accent/30 p-8 md:p-12 backdrop-blur-glass space-y-8">
          <section>
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold text-accent">Agreement to Terms</h2>
            </div>
            <p className="text-white/70 leading-relaxed">
              By accessing and using The Azad Light Audio platform, you agree to be bound by these Terms of Service
              and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited
              from using or accessing this site.
            </p>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold text-accent">Artist Submissions</h2>
            </div>
            <p className="text-white/70 leading-relaxed mb-4">
              When submitting music to The Azad Light Audio, you agree that:
            </p>
            <ul className="list-disc list-inside space-y-2 text-white/70 ml-4">
              <li>All submitted content is original or you have the rights to use it</li>
              <li>You grant us the right to review and potentially release your music</li>
              <li>Submissions do not infringe on any third-party rights</li>
              <li>We reserve the right to reject any submission without explanation</li>
              <li>Approved submissions may be subject to a separate artist agreement</li>
            </ul>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold text-accent">Intellectual Property</h2>
            </div>
            <p className="text-white/70 leading-relaxed">
              All content on this platform, including but not limited to text, graphics, logos, music, and software,
              is the property of The Azad Light Audio or its content suppliers and is protected by international
              copyright laws. Unauthorized use of any materials may violate copyright, trademark, and other laws.
            </p>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <XCircle className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold text-accent">Prohibited Uses</h2>
            </div>
            <p className="text-white/70 leading-relaxed mb-4">
              You may not use the platform to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-white/70 ml-4">
              <li>Violate any applicable laws or regulations</li>
              <li>Submit fraudulent or misleading information</li>
              <li>Infringe on intellectual property rights of others</li>
              <li>Distribute spam, malware, or harmful content</li>
              <li>Engage in unauthorized access or system interference</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">Limitation of Liability</h2>
            <p className="text-white/70 leading-relaxed">
              The Azad Light Audio shall not be liable for any indirect, incidental, special, consequential, or punitive
              damages resulting from your use of or inability to use the service, even if we have been advised of the
              possibility of such damages.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">Changes to Terms</h2>
            <p className="text-white/70 leading-relaxed">
              We reserve the right to modify these terms at any time. We will notify users of any material changes
              via email or through a notice on our platform. Your continued use of the service after such modifications
              constitutes your acceptance of the updated terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">Contact Information</h2>
            <p className="text-white/70 leading-relaxed">
              Questions about the Terms of Service should be sent to:{' '}
              <a href="mailto:legal@azadlightaudio.com" className="text-accent hover:text-accent/80">
                legal@azadlightaudio.com
              </a>
            </p>
          </section>
        </Card>
      </div>
    </div>
  );
}
