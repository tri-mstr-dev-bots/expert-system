import { type User, type InsertUser, type Artist, type InsertArtist, type Release, type InsertRelease, type Submission, type InsertSubmission, type Stats } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByGoogleId(googleId: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<User>): Promise<User | undefined>;

  // Artists
  getAllArtists(): Promise<Artist[]>;
  getFeaturedArtists(): Promise<Artist[]>;
  getArtist(id: string): Promise<Artist | undefined>;
  createArtist(artist: InsertArtist): Promise<Artist>;
  updateArtist(id: string, artist: Partial<Artist>): Promise<Artist | undefined>;
  deleteArtist(id: string): Promise<boolean>;

  // Releases
  getAllReleases(): Promise<Release[]>;
  getFeaturedReleases(): Promise<Release[]>;
  getRelease(id: string): Promise<Release | undefined>;
  getReleasesByArtist(artistId: string): Promise<Release[]>;
  createRelease(release: InsertRelease): Promise<Release>;
  updateRelease(id: string, release: Partial<Release>): Promise<Release | undefined>;
  deleteRelease(id: string): Promise<boolean>;

  // Submissions
  getAllSubmissions(): Promise<Submission[]>;
  getSubmission(id: string): Promise<Submission | undefined>;
  getSubmissionsByStatus(status: string): Promise<Submission[]>;
  createSubmission(submission: InsertSubmission): Promise<Submission>;
  updateSubmissionStatus(id: string, status: string): Promise<Submission | undefined>;

  // Stats
  getStats(): Promise<Stats>;
  updateStats(): Promise<Stats>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private artists: Map<string, Artist>;
  private releases: Map<string, Release>;
  private submissions: Map<string, Submission>;
  private stats: Stats;

  constructor() {
    this.users = new Map();
    this.artists = new Map();
    this.releases = new Map();
    this.submissions = new Map();
    this.stats = {
      id: randomUUID(),
      signedArtists: 0,
      musicReleases: 0,
      totalStreams: 0,
      newReleases: 0,
      totalUsers: 0,
      pendingSubmissions: 0,
      updatedAt: new Date(),
    };
    
    // Seed with sample data
    this.seedData();
  }

  private seedData() {
    // Sample artists
    const artist1: Artist = {
      id: randomUUID(),
      name: "DJ Azad",
      bio: "Pioneer of Funk Phonk from AJK, blending traditional sounds with modern beats",
      genre: "Funk Phonk",
      imageUrl: null,
      spotifyUrl: "https://spotify.com",
      instagramUrl: "https://instagram.com",
      youtubeUrl: "https://youtube.com",
      streams: 12500,
      releases: 3,
      featured: true,
      createdAt: new Date(),
    };

    const artist2: Artist = {
      id: randomUUID(),
      name: "Light Beats",
      bio: "Creating atmospheric Phonk vibes that transcend boundaries",
      genre: "Phonk",
      imageUrl: null,
      spotifyUrl: null,
      instagramUrl: null,
      youtubeUrl: null,
      streams: 8300,
      releases: 2,
      featured: true,
      createdAt: new Date(),
    };

    this.artists.set(artist1.id, artist1);
    this.artists.set(artist2.id, artist2);

    // Sample releases
    const release1: Release = {
      id: randomUUID(),
      title: "Kashmir Nights",
      artistId: artist1.id,
      artistName: artist1.name,
      genre: "Funk Phonk",
      releaseDate: new Date('2024-01-15'),
      coverArt: null,
      audioUrl: "/Audio/azad-light-welcome.mp3",
      spotifyUrl: "https://spotify.com",
      appleMusicUrl: "https://music.apple.com",
      streams: 5200,
      duration: "3:45",
      featured: true,
      createdAt: new Date(),
    };

    const release2: Release = {
      id: randomUUID(),
      title: "Phonk Revolution",
      artistId: artist2.id,
      artistName: artist2.name,
      genre: "Phonk",
      releaseDate: new Date('2024-02-01'),
      coverArt: null,
      audioUrl: "/Audio/azad-light-welcome1.mp3",
      spotifyUrl: "https://spotify.com",
      appleMusicUrl: null,
      streams: 3800,
      duration: "4:12",
      featured: true,
      createdAt: new Date(),
    };

    this.releases.set(release1.id, release1);
    this.releases.set(release2.id, release2);

    this.updateStatsSync();
  }

  private updateStatsSync() {
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    this.stats = {
      ...this.stats,
      signedArtists: this.artists.size,
      musicReleases: this.releases.size,
      totalStreams: Array.from(this.releases.values()).reduce((sum, r) => sum + (r.streams || 0), 0),
      newReleases: Array.from(this.releases.values()).filter(r => new Date(r.releaseDate) > thirtyDaysAgo).length,
      totalUsers: this.users.size,
      pendingSubmissions: Array.from(this.submissions.values()).filter(s => s.status === 'pending').length,
      updatedAt: new Date(),
    };
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(u => u.email === email);
  }

  async getUserByGoogleId(googleId: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(u => u.googleId === googleId);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser,
      id,
      createdAt: new Date(),
      lastLogin: new Date(),
    };
    this.users.set(id, user);
    this.updateStatsSync();
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    const updated = { ...user, ...updates };
    this.users.set(id, updated);
    return updated;
  }

  // Artists
  async getAllArtists(): Promise<Artist[]> {
    return Array.from(this.artists.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getFeaturedArtists(): Promise<Artist[]> {
    return Array.from(this.artists.values())
      .filter(a => a.featured)
      .sort((a, b) => (b.streams || 0) - (a.streams || 0));
  }

  async getArtist(id: string): Promise<Artist | undefined> {
    return this.artists.get(id);
  }

  async createArtist(insertArtist: InsertArtist): Promise<Artist> {
    const id = randomUUID();
    const artist: Artist = { ...insertArtist, id, createdAt: new Date() };
    this.artists.set(id, artist);
    this.updateStatsSync();
    return artist;
  }

  async updateArtist(id: string, updates: Partial<Artist>): Promise<Artist | undefined> {
    const artist = this.artists.get(id);
    if (!artist) return undefined;
    const updated = { ...artist, ...updates };
    this.artists.set(id, updated);
    return updated;
  }

  async deleteArtist(id: string): Promise<boolean> {
    const deleted = this.artists.delete(id);
    if (deleted) this.updateStatsSync();
    return deleted;
  }

  // Releases
  async getAllReleases(): Promise<Release[]> {
    return Array.from(this.releases.values()).sort((a, b) => 
      new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
    );
  }

  async getFeaturedReleases(): Promise<Release[]> {
    return Array.from(this.releases.values())
      .filter(r => r.featured)
      .sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime())
      .slice(0, 6);
  }

  async getRelease(id: string): Promise<Release | undefined> {
    return this.releases.get(id);
  }

  async getReleasesByArtist(artistId: string): Promise<Release[]> {
    return Array.from(this.releases.values())
      .filter(r => r.artistId === artistId)
      .sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime());
  }

  async createRelease(insertRelease: InsertRelease): Promise<Release> {
    const id = randomUUID();
    const release: Release = { ...insertRelease, id, createdAt: new Date() };
    this.releases.set(id, release);
    
    // Update artist release count
    const artist = this.artists.get(release.artistId);
    if (artist) {
      artist.releases = (artist.releases || 0) + 1;
      this.artists.set(artist.id, artist);
    }
    
    this.updateStatsSync();
    return release;
  }

  async updateRelease(id: string, updates: Partial<Release>): Promise<Release | undefined> {
    const release = this.releases.get(id);
    if (!release) return undefined;
    const updated = { ...release, ...updates };
    this.releases.set(id, updated);
    this.updateStatsSync();
    return updated;
  }

  async deleteRelease(id: string): Promise<boolean> {
    const release = this.releases.get(id);
    if (!release) return false;
    
    const deleted = this.releases.delete(id);
    if (deleted) {
      // Update artist release count
      const artist = this.artists.get(release.artistId);
      if (artist && artist.releases) {
        artist.releases = Math.max(0, artist.releases - 1);
        this.artists.set(artist.id, artist);
      }
      this.updateStatsSync();
    }
    return deleted;
  }

  // Submissions
  async getAllSubmissions(): Promise<Submission[]> {
    return Array.from(this.submissions.values()).sort((a, b) => 
      new Date(b.submittedAt!).getTime() - new Date(a.submittedAt!).getTime()
    );
  }

  async getSubmission(id: string): Promise<Submission | undefined> {
    return this.submissions.get(id);
  }

  async getSubmissionsByStatus(status: string): Promise<Submission[]> {
    return Array.from(this.submissions.values())
      .filter(s => s.status === status)
      .sort((a, b) => new Date(b.submittedAt!).getTime() - new Date(a.submittedAt!).getTime());
  }

  async createSubmission(insertSubmission: InsertSubmission): Promise<Submission> {
    const id = randomUUID();
    const submission: Submission = { 
      ...insertSubmission, 
      id, 
      status: 'pending',
      submittedAt: new Date() 
    };
    this.submissions.set(id, submission);
    this.updateStatsSync();
    return submission;
  }

  async updateSubmissionStatus(id: string, status: string): Promise<Submission | undefined> {
    const submission = this.submissions.get(id);
    if (!submission) return undefined;
    const updated = { ...submission, status };
    this.submissions.set(id, updated);
    this.updateStatsSync();
    return updated;
  }

  // Stats
  async getStats(): Promise<Stats> {
    this.updateStatsSync();
    return this.stats;
  }

  async updateStats(): Promise<Stats> {
    this.updateStatsSync();
    return this.stats;
  }
}

export const storage = new MemStorage();
