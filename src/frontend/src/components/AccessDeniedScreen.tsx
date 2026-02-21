import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { ShieldAlert } from 'lucide-react';

export default function AccessDeniedScreen() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="mb-6 flex justify-center">
          <div className="rounded-full bg-destructive/10 p-6">
            <ShieldAlert className="h-16 w-16 text-destructive" />
          </div>
        </div>
        <h1 className="text-3xl font-serif font-bold text-primary mb-3">Access Denied</h1>
        <p className="text-muted-foreground mb-6 leading-relaxed">
          You don't have permission to access this page. Only administrators can manage songs.
        </p>
        <Link to="/">
          <Button className="bg-primary hover:bg-primary/90">
            Return to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}

