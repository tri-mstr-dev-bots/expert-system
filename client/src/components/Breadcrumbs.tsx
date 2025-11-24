import { Link, useLocation } from 'wouter';
import { ChevronRight, Home } from 'lucide-react';

export function Breadcrumbs() {
  const [location] = useLocation();
  
  const pathSegments = location.split('/').filter(Boolean);
  
  // Don't show breadcrumbs on home page
  if (pathSegments.length === 0) {
    return null;
  }

  const breadcrumbItems = [
    { name: 'Home', path: '/', icon: Home },
    ...pathSegments.map((segment, index) => {
      const path = '/' + pathSegments.slice(0, index + 1).join('/');
      const name = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
      return { name, path };
    }),
  ];

  return (
    <nav className="bg-black/50 border-b border-accent/20 py-3">
      <div className="container mx-auto px-4">
        <ol className="flex items-center gap-2 text-sm flex-wrap" data-testid="breadcrumbs">
          {breadcrumbItems.map((item, index) => {
            const isLast = index === breadcrumbItems.length - 1;
            const Icon = item.icon;

            return (
              <li key={item.path} className="flex items-center gap-2">
                {index > 0 && (
                  <ChevronRight className="w-4 h-4 text-accent/50" />
                )}
                {isLast ? (
                  <span className="text-accent font-medium" data-testid={`breadcrumb-current`}>
                    {Icon && <Icon className="w-4 h-4 inline mr-1" />}
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.path} data-testid={`breadcrumb-link-${item.name.toLowerCase()}`}>
                    <span className="text-white/60 hover:text-accent transition-colors cursor-pointer">
                      {Icon && <Icon className="w-4 h-4 inline mr-1" />}
                      {item.name}
                    </span>
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
