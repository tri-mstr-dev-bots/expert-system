import { Music } from 'lucide-react';

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="text-center">
        <div className="relative w-20 h-20 mx-auto mb-6">
          <div className="absolute inset-0 bg-gradient-to-br from-accent to-accent/50 rounded-full animate-ping opacity-75"></div>
          <div className="relative w-20 h-20 bg-black border-2 border-accent rounded-full flex items-center justify-center">
            <Music className="w-10 h-10 text-accent animate-pulse" />
          </div>
        </div>
        <p className="text-accent font-semibold text-lg">Loading...</p>
      </div>
    </div>
  );
}
