import { Shield, Copyright as CopyrightIcon, FileText, AlertTriangle } from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function Copyright() {
  return (
    <div className="min-h-screen bg-black pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-accent mb-4">Copyright Information</h1>
          <p className="text-white/60">Protecting creative rights since 2024</p>
        </div>

        <Card className="bg-card/50 border-accent/30 p-8 md:p-12 backdrop-blur-glass space-y-8">
          <section>
            <div className="flex items-center gap-3 mb-4">
              <CopyrightIcon className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold text-accent">Copyright Notice</h2>
            </div>
            <p className="text-white/70 leading-relaxed">
              All content on The Azad Light Audio platform, including music, artwork, text, graphics, logos, and design
              elements, is protected by copyright and other intellectual property laws. © {new Date().getFullYear()} The
              Azad Light Audio. All rights reserved.
            </p>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold text-accent">Artist Rights</h2>
            </div>
            <p className="text-white/70 leading-relaxed mb-4">
              We respect the intellectual property rights of artists and expect others to do the same. Artists who
              sign with The Azad Light Audio:
            </p>
            <ul className="list-disc list-inside space-y-2 text-white/70 ml-4">
              <li>Retain ownership of their master recordings</li>
              <li>Grant us distribution and promotional rights as outlined in agreements</li>
              <li>Receive fair compensation for their creative work</li>
              <li>Have the right to terminate agreements under specified conditions</li>
            </ul>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold text-accent">DMCA Policy</h2>
            </div>
            <p className="text-white/70 leading-relaxed mb-4">
              The Azad Light Audio complies with the Digital Millennium Copyright Act (DMCA). If you believe that your
              copyrighted work has been copied in a way that constitutes copyright infringement, please provide our
              copyright agent with the following information:
            </p>
            <ul className="list-disc list-inside space-y-2 text-white/70 ml-4">
              <li>A physical or electronic signature of the copyright owner</li>
              <li>Identification of the copyrighted work claimed to have been infringed</li>
              <li>Identification of the material that is claimed to be infringing</li>
              <li>Your contact information (address, telephone number, email)</li>
              <li>A statement that you have a good faith belief that the use is not authorized</li>
              <li>A statement that the information in the notification is accurate</li>
            </ul>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold text-accent">Fair Use</h2>
            </div>
            <p className="text-white/70 leading-relaxed">
              Limited use of copyrighted material without permission may be allowed under fair use doctrine for purposes
              such as criticism, comment, news reporting, teaching, scholarship, or research. However, fair use is
              determined on a case-by-case basis and is subject to legal interpretation.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">Licensing Inquiries</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              For licensing inquiries regarding music from our catalog, please contact our licensing department:
            </p>
            <p className="text-white/70">
              Email:{' '}
              <a href="mailto:licensing@azadlightaudio.com" className="text-accent hover:text-accent/80">
                licensing@azadlightaudio.com
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">Copyright Agent</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              For copyright infringement claims, please contact our designated copyright agent:
            </p>
            <div className="text-white/70 space-y-1">
              <p>The Azad Light Audio</p>
              <p>Copyright Agent</p>
              <p>Azad Jammu & Kashmir</p>
              <p>
                Email:{' '}
                <a href="mailto:copyright@azadlightaudio.com" className="text-accent hover:text-accent/80">
                  copyright@azadlightaudio.com
                </a>
              </p>
            </div>
          </section>
        </Card>
      </div>
    </div>
  );
}
