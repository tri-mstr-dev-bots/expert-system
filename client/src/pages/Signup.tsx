import { UserPlus } from 'lucide-react';
import { SiGoogle } from 'react-icons/si';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Link } from 'wouter';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type SignupForm = z.infer<typeof signupSchema>;

export default function Signup() {
  const form = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = (data: SignupForm) => {
    console.log('Signup data:', data);
    // Handle signup logic
  };

  const handleGoogleSignup = () => {
    window.location.href = '/auth/google';
  };

  return (
    <div className="min-h-screen bg-black pt-24 pb-20 flex items-center">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-accent mb-4">Join Us</h1>
            <p className="text-white/70">Create your account to get started</p>
          </div>

          <Card className="bg-card/50 border-accent/30 p-8 backdrop-blur-glass">
            {/* Google Sign Up */}
            <Button
              onClick={handleGoogleSignup}
              variant="outline"
              className="w-full border-accent text-white hover:bg-accent hover:text-black mb-6"
              data-testid="button-google-signup"
            >
              <SiGoogle className="w-5 h-5 mr-2" />
              Continue with Google
            </Button>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-accent/30"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-card text-white/60">Or sign up with email</span>
              </div>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Name</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="Your name"
                          className="bg-black/50 border-accent/30 text-white placeholder:text-white/40"
                          data-testid="input-name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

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

                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Confirm Password</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="password"
                          placeholder="••••••••"
                          className="bg-black/50 border-accent/30 text-white placeholder:text-white/40"
                          data-testid="input-confirm-password"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex items-start text-sm">
                  <input
                    type="checkbox"
                    className="mr-2 mt-1 accent-accent"
                    required
                    data-testid="checkbox-terms"
                  />
                  <label className="text-white/70">
                    I agree to the{' '}
                    <Link href="/terms" data-testid="link-terms">
                      <span className="text-accent hover:text-accent/80 cursor-pointer">
                        Terms of Service
                      </span>
                    </Link>{' '}
                    and{' '}
                    <Link href="/privacy" data-testid="link-privacy">
                      <span className="text-accent hover:text-accent/80 cursor-pointer">
                        Privacy Policy
                      </span>
                    </Link>
                  </label>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-accent text-black hover:bg-accent/90"
                  data-testid="button-signup"
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Create Account
                </Button>
              </form>
            </Form>

            <p className="text-center text-sm text-white/60 mt-6">
              Already have an account?{' '}
              <Link href="/login" data-testid="link-login">
                <span className="text-accent hover:text-accent/80 cursor-pointer font-medium">
                  Sign in
                </span>
              </Link>
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
