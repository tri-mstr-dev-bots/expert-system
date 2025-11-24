import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertArtistSchema, insertReleaseSchema, insertSubmissionSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Stats
  app.get('/api/stats', async (_req, res) => {
    try {
      const stats = await storage.getStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch stats' });
    }
  });

  // Artists
  app.get('/api/artists', async (_req, res) => {
    try {
      const artists = await storage.getAllArtists();
      res.json(artists);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch artists' });
    }
  });

  app.get('/api/artists/featured', async (_req, res) => {
    try {
      const artists = await storage.getFeaturedArtists();
      res.json(artists);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch featured artists' });
    }
  });

  app.get('/api/artists/:id', async (req, res) => {
    try {
      const artist = await storage.getArtist(req.params.id);
      if (!artist) {
        return res.status(404).json({ error: 'Artist not found' });
      }
      res.json(artist);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch artist' });
    }
  });

  app.post('/api/artists', async (req, res) => {
    try {
      const result = insertArtistSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: 'Invalid artist data', details: result.error });
      }
      const artist = await storage.createArtist(result.data);
      res.status(201).json(artist);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create artist' });
    }
  });

  // Releases
  app.get('/api/releases', async (_req, res) => {
    try {
      const releases = await storage.getAllReleases();
      res.json(releases);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch releases' });
    }
  });

  app.get('/api/releases/featured', async (_req, res) => {
    try {
      const releases = await storage.getFeaturedReleases();
      res.json(releases);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch featured releases' });
    }
  });

  app.get('/api/releases/:id', async (req, res) => {
    try {
      const release = await storage.getRelease(req.params.id);
      if (!release) {
        return res.status(404).json({ error: 'Release not found' });
      }
      res.json(release);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch release' });
    }
  });

  app.post('/api/releases', async (req, res) => {
    try {
      const result = insertReleaseSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: 'Invalid release data', details: result.error });
      }
      const release = await storage.createRelease(result.data);
      res.status(201).json(release);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create release' });
    }
  });

  // Submissions
  app.get('/api/submissions', async (_req, res) => {
    try {
      const submissions = await storage.getAllSubmissions();
      res.json(submissions);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch submissions' });
    }
  });

  app.get('/api/submissions/:id', async (req, res) => {
    try {
      const submission = await storage.getSubmission(req.params.id);
      if (!submission) {
        return res.status(404).json({ error: 'Submission not found' });
      }
      res.json(submission);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch submission' });
    }
  });

  app.post('/api/submissions', async (req, res) => {
    try {
      const result = insertSubmissionSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: 'Invalid submission data', details: result.error });
      }
      const submission = await storage.createSubmission(result.data);
      res.status(201).json(submission);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create submission' });
    }
  });

  app.patch('/api/submissions/:id/status', async (req, res) => {
    try {
      const { status } = req.body;
      if (!status || !['pending', 'approved', 'rejected'].includes(status)) {
        return res.status(400).json({ error: 'Invalid status' });
      }
      const submission = await storage.updateSubmissionStatus(req.params.id, status);
      if (!submission) {
        return res.status(404).json({ error: 'Submission not found' });
      }
      res.json(submission);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update submission status' });
    }
  });

  // Auth endpoints (placeholder for Google OAuth)
  app.get('/api/auth/me', async (req, res) => {
    // In a real app, this would check session/token
    res.json({
      id: '1',
      name: 'Demo User',
      email: 'demo@azadlightaudio.com',
      role: 'user',
      googleId: null,
      avatar: null,
      createdAt: new Date(),
      lastLogin: new Date(),
    });
  });

  app.get('/auth/google', (_req, res) => {
    res.redirect('/');
  });

  app.get('/auth/google/callback', (_req, res) => {
    res.redirect('/dashboard');
  });

  app.get('/auth/logout', (_req, res) => {
    res.redirect('/');
  });

  const httpServer = createServer(app);

  return httpServer;
}
