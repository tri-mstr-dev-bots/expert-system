import { Upload, Music, Send } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { insertSubmissionSchema } from '@shared/schema';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';

const submitFormSchema = insertSubmissionSchema.extend({
  genre: z.string().min(2, 'Genre is required'),
});

type SubmitForm = z.infer<typeof submitFormSchema>;

export default function Submit() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const form = useForm<SubmitForm>({
    resolver: zodResolver(submitFormSchema),
    defaultValues: {
      artistName: '',
      email: '',
      trackTitle: '',
      genre: '',
      soundcloudLink: '',
      spotifyLink: '',
      instagramHandle: '',
      message: '',
    },
  });

  const submitMutation = useMutation({
    mutationFn: (data: SubmitForm) => apiRequest('POST', '/api/submissions', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/submissions'] });
      toast({
        title: 'Submission received!',
        description: "We'll review your music and get back to you soon.",
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: 'Submission failed',
        description: 'Please try again later.',
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: SubmitForm) => {
    submitMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-black pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold text-accent mb-6">Submit Your Music</h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Join The Azad Light Audio family. Submit your Funk Phonk tracks for consideration
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Guidelines */}
          <Card className="bg-card/50 border-accent/30 p-8 backdrop-blur-glass mb-8">
            <div className="flex items-center gap-3 mb-6">
              <Upload className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold text-accent">Submission Guidelines</h2>
            </div>
            <ul className="space-y-3 text-white/70">
              <li className="flex items-start gap-3">
                <span className="text-accent mt-1">•</span>
                <span>Music must be original and produced by you or your team</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent mt-1">•</span>
                <span>Funk Phonk genre preferred, but we're open to experimental fusion</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent mt-1">•</span>
                <span>Include links to your best work on SoundCloud or Spotify</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent mt-1">•</span>
                <span>Be patient - we review every submission carefully</span>
              </li>
            </ul>
          </Card>

          {/* Submission Form */}
          <Card className="bg-card/50 border-accent/30 p-8 backdrop-blur-glass">
            <div className="flex items-center gap-3 mb-6">
              <Music className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold text-accent">Your Details</h2>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="artistName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Artist Name *</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="Your artist name"
                            className="bg-black/50 border-accent/30 text-white placeholder:text-white/40"
                            data-testid="input-artist-name"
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
                        <FormLabel className="text-white">Email *</FormLabel>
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
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="trackTitle"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Track Title *</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="Name of your track"
                            className="bg-black/50 border-accent/30 text-white placeholder:text-white/40"
                            data-testid="input-track-title"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="genre"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Genre *</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="e.g., Funk Phonk, Phonk, etc."
                            className="bg-black/50 border-accent/30 text-white placeholder:text-white/40"
                            data-testid="input-genre"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="soundcloudLink"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">SoundCloud Link</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          value={field.value || ''}
                          placeholder="https://soundcloud.com/yourtrack"
                          className="bg-black/50 border-accent/30 text-white placeholder:text-white/40"
                          data-testid="input-soundcloud"
                        />
                      </FormControl>
                      <FormDescription className="text-white/50">
                        Share your track on SoundCloud
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="spotifyLink"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Spotify Link</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          value={field.value || ''}
                          placeholder="https://open.spotify.com/track/..."
                          className="bg-black/50 border-accent/30 text-white placeholder:text-white/40"
                          data-testid="input-spotify"
                        />
                      </FormControl>
                      <FormDescription className="text-white/50">
                        Or share your Spotify track
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="instagramHandle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Instagram Handle</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          value={field.value || ''}
                          placeholder="@yourhandle"
                          className="bg-black/50 border-accent/30 text-white placeholder:text-white/40"
                          data-testid="input-instagram"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Additional Message</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          value={field.value || ''}
                          placeholder="Tell us about yourself and your music..."
                          rows={5}
                          className="bg-black/50 border-accent/30 text-white placeholder:text-white/40"
                          data-testid="input-message"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={submitMutation.isPending}
                  className="w-full bg-accent text-black hover:bg-accent/90"
                  data-testid="button-submit"
                >
                  <Send className="w-4 h-4 mr-2" />
                  {submitMutation.isPending ? 'Submitting...' : 'Submit for Review'}
                </Button>
              </form>
            </Form>
          </Card>
        </div>
      </div>
    </div>
  );
}
