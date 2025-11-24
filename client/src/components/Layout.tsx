import { Header } from './Header';
import { Footer } from './Footer';
import { Breadcrumbs } from './Breadcrumbs';
import { useLocation } from 'wouter';
import { useState, useEffect } from 'react';
import { LoadingScreen } from './LoadingScreen';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [prevLocation, setPrevLocation] = useState(location);

  useEffect(() => {
    if (location !== prevLocation) {
      setIsLoading(true);
      setPrevLocation(location);
      
      // Simulate page transition delay for smooth loading state
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [location, prevLocation]);

  return (
    <div className="min-h-screen flex flex-col">
      {isLoading && <LoadingScreen />}
      <Header />
      <Breadcrumbs />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
