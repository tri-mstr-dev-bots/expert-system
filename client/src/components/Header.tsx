import { Link, useLocation } from 'wouter';
import { Music, Menu, X, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

export function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/artists', label: 'Artists' },
    { href: '/releases', label: 'Releases' },
    { href: '/submit', label: 'Submit' },
    { href: '/contact', label: 'Contact' },
  ];

  const isActive = (href: string) => location === href;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b-2 border-accent bg-black/95 backdrop-blur-glass">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" data-testid="link-home">
            <div className="flex flex-col leading-none cursor-pointer group">
              <span className="text-2xl font-bold text-accent group-hover:text-accent/80 transition-colors">
                THE AZAD
              </span>
              <span className="text-sm font-semibold text-accent/90 group-hover:text-accent/70 transition-colors">
                LIGHT AUDIO
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                data-testid={`link-${link.label.toLowerCase()}`}
              >
                <span
                  className={`text-sm font-medium transition-all cursor-pointer ${
                    isActive(link.href)
                      ? 'text-accent'
                      : 'text-white/80 hover:text-accent'
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>

          {/* Desktop Search & Auth */}
          <div className="hidden lg:flex items-center gap-4">
            {searchOpen ? (
              <div className="flex items-center gap-2 bg-white/10 border border-accent/30 rounded-full px-4 py-2">
                <Search className="w-4 h-4 text-accent" />
                <Input
                  placeholder="Search..."
                  className="bg-transparent border-none text-white placeholder:text-white/60 focus-visible:ring-0 w-48"
                  data-testid="input-search"
                  autoFocus
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  className="text-white/60 hover:text-white"
                  data-testid="button-close-search"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSearchOpen(true)}
                className="text-accent hover:text-accent/80"
                data-testid="button-search"
              >
                <Search className="w-5 h-5" />
              </Button>
            )}
            <Link href="/login" data-testid="link-login">
              <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-black">
                Login
              </Button>
            </Link>
            <Link href="/signup" data-testid="link-signup">
              <Button className="bg-accent text-black hover:bg-accent/90">
                Sign Up
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-accent"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-accent/30 py-4 space-y-3">
            <div className="flex items-center gap-2 bg-white/10 border border-accent/30 rounded-full px-4 py-2 mb-4">
              <Search className="w-4 h-4 text-accent" />
              <Input
                placeholder="Search..."
                className="bg-transparent border-none text-white placeholder:text-white/60 focus-visible:ring-0"
                data-testid="input-search-mobile"
              />
            </div>
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} data-testid={`link-mobile-${link.label.toLowerCase()}`}>
                <div
                  className={`block px-4 py-2 rounded-md transition-colors ${
                    isActive(link.href)
                      ? 'bg-accent/20 text-accent'
                      : 'text-white/80 hover:bg-white/5 hover:text-accent'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </div>
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-4 border-t border-accent/30">
              <Link href="/login" data-testid="link-login-mobile">
                <Button
                  variant="outline"
                  className="w-full border-accent text-accent hover:bg-accent hover:text-black"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Login
                </Button>
              </Link>
              <Link href="/signup" data-testid="link-signup-mobile">
                <Button
                  className="w-full bg-accent text-black hover:bg-accent/90"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
