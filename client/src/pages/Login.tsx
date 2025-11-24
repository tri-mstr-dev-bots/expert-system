import { LogIn } from 'lucide-react';
import { SiGoogle } from 'react-icons/si';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Link } from 'wouter';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function Login() {
  const form = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (data: LoginForm) => {
    console.log('Login data:', data);
    // Handle login logic
  };

  const handleGoogleLogin = () => {
    window.location.href = '/auth/google';
  };

  return (
    <div className="min-h-screen bg-black pt-24 pb-20 flex items-center">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-accent mb-4">Welcome Back</h1>
            <p className="text-white/70">Sign in to access your account</p>
          </div>

          <Card className="bg-card/50 border-accent/30 p-8 backdrop-blur-glass">
            {/* Google Sign In */}
            <Button
              onClick={handleGoogleLogin}
              variant="outline"
              className="w-full border-accent text-white hover:bg-accent hover:text-black mb-6"
              data-testid="button-google-login"
            >
              <SiGoogle className="w-5 h-5 mr-2" />
              Continue with Google
            </Button>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-accent/30"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-card text-white/60">Or continue with email</span>
              </div>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Email</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="email"
                          placeholder="your@email.com"
                          className="bg-black/50 border-accent/30 text-white placeholder:text-white/40"
                          data-testid="input-email"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Password</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="password"
                          placeholder="••••••••"
                          className="bg-black/50 border-accent/30 text-white placeholder:text-white/40"
                          data-testid="input-password"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center text-white/70 cursor-pointer">
                    <input
                      type="checkbox"
                      className="mr-2 accent-accent"
                      data-testid="checkbox-remember"
                    />
                    Remember me
                  </label>
                  <a href="#" className="text-accent hover:text-accent/80" data-testid="link-forgot-password">
                    Forgot password?
                  </a>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-accent text-black hover:bg-accent/90"
                  data-testid="button-login"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Sign In
                </Button>
              </form>
            </Form>

            <p className="text-center text-sm text-white/60 mt-6">
              Don't have an account?{' '}
              <Link href="/signup" data-testid="link-signup">
                <span className="text-accent hover:text-accent/80 cursor-pointer font-medium">
                  Sign up
                </span>
              </Link>
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
