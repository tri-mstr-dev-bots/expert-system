import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  googleId: text("google_id").unique(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  avatar: text("avatar"),
  role: text("role").notNull().default('user'),
  createdAt: timestamp("created_at").defaultNow(),
  lastLogin: timestamp("last_login"),
});

export const artists = pgTable("artists", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  bio: text("bio"),
  genre: text("genre").notNull(),
  imageUrl: text("image_url"),
  spotifyUrl: text("spotify_url"),
  instagramUrl: text("instagram_url"),
  youtubeUrl: text("youtube_url"),
  streams: integer("streams").default(0),
  releases: integer("releases").default(0),
  featured: boolean("featured").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const releases = pgTable("releases", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  artistId: varchar("artist_id").notNull(),
  artistName: text("artist_name").notNull(),
  genre: text("genre").notNull(),
  releaseDate: timestamp("release_date").notNull(),
  coverArt: text("cover_art"),
  audioUrl: text("audio_url"),
  spotifyUrl: text("spotify_url"),
  appleMusicUrl: text("apple_music_url"),
  streams: integer("streams").default(0),
  duration: text("duration"),
  featured: boolean("featured").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const submissions = pgTable("submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  artistName: text("artist_name").notNull(),
  email: text("email").notNull(),
  trackTitle: text("track_title").notNull(),
  genre: text("genre").notNull(),
  soundcloudLink: text("soundcloud_link"),
  spotifyLink: text("spotify_link"),
  instagramHandle: text("instagram_handle"),
  message: text("message"),
  status: text("status").notNull().default('pending'),
  submittedAt: timestamp("submitted_at").defaultNow(),
});

export const stats = pgTable("stats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  signedArtists: integer("signed_artists").default(0),
  musicReleases: integer("music_releases").default(0),
  totalStreams: integer("total_streams").default(0),
  newReleases: integer("new_releases").default(0),
  totalUsers: integer("total_users").default(0),
  pendingSubmissions: integer("pending_submissions").default(0),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertArtistSchema = createInsertSchema(artists).omit({ id: true, createdAt: true });
export const insertReleaseSchema = createInsertSchema(releases).omit({ id: true, createdAt: true });
export const insertSubmissionSchema = createInsertSchema(submissions).omit({ id: true, submittedAt: true });

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertArtist = z.infer<typeof insertArtistSchema>;
export type Artist = typeof artists.$inferSelect;

export type InsertRelease = z.infer<typeof insertReleaseSchema>;
export type Release = typeof releases.$inferSelect;

export type InsertSubmission = z.infer<typeof insertSubmissionSchema>;
export type Submission = typeof submissions.$inferSelect;

export type Stats = typeof stats.$inferSelect;
