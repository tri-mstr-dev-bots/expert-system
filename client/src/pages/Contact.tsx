import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { SiInstagram, SiSpotify, SiSoundcloud } from 'react-icons/si';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function Contact() {
  const { toast } = useToast();
  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const onSubmit = (data: ContactForm) => {
    console.log('Contact form data:', data);
    toast({
      title: 'Message sent!',
      description: "We'll get back to you as soon as possible.",
    });
    form.reset();
  };

  return (
    <div className="min-h-screen bg-black pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold text-accent mb-6">Contact Us</h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Get in touch with The Azad Light Audio team
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="bg-card/50 border-accent/30 p-8 backdrop-blur-glass">
            <h2 className="text-2xl font-bold text-accent mb-6">Send us a message</h2>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Subject</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="What's this about?"
                          className="bg-black/50 border-accent/30 text-white placeholder:text-white/40"
                          data-testid="input-subject"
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
                      <FormLabel className="text-white">Message</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          placeholder="Tell us more..."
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
                  className="w-full bg-accent text-black hover:bg-accent/90"
                  data-testid="button-send"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </Form>
          </Card>

          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="bg-card/50 border-accent/30 p-6 backdrop-blur-glass">
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-accent mt-1" />
                <div>
                  <h3 className="font-bold text-white mb-2">Email</h3>
                  <a
                    href="mailto:info@azadlightaudio.com"
                    className="text-white/70 hover:text-accent transition-colors"
                    data-testid="link-email"
                  >
                    info@azadlightaudio.com
                  </a>
                </div>
              </div>
            </Card>

            <Card className="bg-card/50 border-accent/30 p-6 backdrop-blur-glass">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-accent mt-1" />
                <div>
                  <h3 className="font-bold text-white mb-2">Location</h3>
                  <p className="text-white/70" data-testid="text-location">
                    Azad Jammu & Kashmir
                  </p>
                </div>
              </div>
            </Card>

            <Card className="bg-card/50 border-accent/30 p-6 backdrop-blur-glass">
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-accent mt-1" />
                <div>
                  <h3 className="font-bold text-white mb-2">Phone</h3>
                  <a
                    href="tel:+92123456789"
                    className="text-white/70 hover:text-accent transition-colors"
                    data-testid="link-phone"
                  >
                    +92 123 456 789
                  </a>
                </div>
              </div>
            </Card>

            <Card className="bg-card/50 border-accent/30 p-6 backdrop-blur-glass">
              <h3 className="font-bold text-white mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a
                  href="https://spotify.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-black/50 border border-accent/30 rounded-md flex items-center justify-center text-white/70 hover:text-accent hover:border-accent transition-all hover-elevate"
                  data-testid="link-social-spotify"
                >
                  <SiSpotify className="w-5 h-5" />
                </a>
                <a
                  href="https://soundcloud.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-black/50 border border-accent/30 rounded-md flex items-center justify-center text-white/70 hover:text-accent hover:border-accent transition-all hover-elevate"
                  data-testid="link-social-soundcloud"
                >
                  <SiSoundcloud className="w-5 h-5" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-black/50 border border-accent/30 rounded-md flex items-center justify-center text-white/70 hover:text-accent hover:border-accent transition-all hover-elevate"
                  data-testid="link-social-instagram"
                >
                  <SiInstagram className="w-5 h-5" />
                </a>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
