import { Link } from 'wouter';
import { Music2, Instagram, Youtube, Facebook } from 'lucide-react';
import { SiSpotify, SiSoundcloud } from 'react-icons/si';

export function Footer() {
  return (
    <footer className="bg-black border-t-2 border-accent">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex flex-col leading-none">
              <span className="text-2xl font-bold text-accent">THE AZAD</span>
              <span className="text-sm font-semibold text-accent/90">LIGHT AUDIO</span>
            </div>
            <p className="text-sm text-white/60">
              First Funk Phonk Record Label from Azad Jammu & Kashmir
            </p>
            <div className="flex gap-3">
              <a
                href="https://spotify.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-accent transition-colors"
                data-testid="link-spotify"
              >
                <SiSpotify className="w-5 h-5" />
              </a>
              <a
                href="https://soundcloud.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-accent transition-colors"
                data-testid="link-soundcloud"
              >
                <SiSoundcloud className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-accent transition-colors"
                data-testid="link-instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-accent transition-colors"
                data-testid="link-youtube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-accent font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" data-testid="link-footer-about">
                  <span className="text-sm text-white/60 hover:text-accent transition-colors cursor-pointer">
                    About Us
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/artists" data-testid="link-footer-artists">
                  <span className="text-sm text-white/60 hover:text-accent transition-colors cursor-pointer">
                    Artists
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/releases" data-testid="link-footer-releases">
                  <span className="text-sm text-white/60 hover:text-accent transition-colors cursor-pointer">
                    Releases
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/contact" data-testid="link-footer-contact">
                  <span className="text-sm text-white/60 hover:text-accent transition-colors cursor-pointer">
                    Contact
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* For Artists */}
          <div>
            <h3 className="text-accent font-semibold mb-4">For Artists</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/submit" data-testid="link-footer-submit">
                  <span className="text-sm text-white/60 hover:text-accent transition-colors cursor-pointer">
                    Submit Music
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/dashboard" data-testid="link-footer-dashboard">
                  <span className="text-sm text-white/60 hover:text-accent transition-colors cursor-pointer">
                    Dashboard
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/login" data-testid="link-footer-login">
                  <span className="text-sm text-white/60 hover:text-accent transition-colors cursor-pointer">
                    Artist Login
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-accent font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" data-testid="link-footer-privacy">
                  <span className="text-sm text-white/60 hover:text-accent transition-colors cursor-pointer">
                    Privacy Policy
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/terms" data-testid="link-footer-terms">
                  <span className="text-sm text-white/60 hover:text-accent transition-colors cursor-pointer">
                    Terms of Service
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/copyright" data-testid="link-footer-copyright">
                  <span className="text-sm text-white/60 hover:text-accent transition-colors cursor-pointer">
                    Copyright Info
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-accent/30 pt-8 text-center">
          <p className="text-sm text-white/60">
            © {new Date().getFullYear()} The Azad Light Audio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
