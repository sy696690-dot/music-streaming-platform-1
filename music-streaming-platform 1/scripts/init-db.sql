-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  username TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create songs table
CREATE TABLE IF NOT EXISTS songs (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  artist TEXT NOT NULL,
  album TEXT,
  duration INTEGER,
  cover_url TEXT,
  audio_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create playlists table
CREATE TABLE IF NOT EXISTS playlists (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Create playlist_songs table (junction table)
CREATE TABLE IF NOT EXISTS playlist_songs (
  id TEXT PRIMARY KEY,
  playlist_id TEXT NOT NULL,
  song_id TEXT NOT NULL,
  added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (playlist_id) REFERENCES playlists(id),
  FOREIGN KEY (song_id) REFERENCES songs(id)
);

-- Create favorites table
CREATE TABLE IF NOT EXISTS favorites (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  song_id TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (song_id) REFERENCES songs(id),
  UNIQUE(user_id, song_id)
);

-- Insert sample songs
INSERT INTO songs (id, title, artist, album, duration, cover_url, audio_url) VALUES
('1', 'Midnight Dreams', 'Luna Echo', 'Starlight', 245, '/placeholder.svg?height=200&width=200', '/placeholder.svg?height=1&width=1'),
('2', 'Electric Pulse', 'Neon Vibes', 'Neon City', 198, '/placeholder.svg?height=200&width=200', '/placeholder.svg?height=1&width=1'),
('3', 'Summer Breeze', 'Coastal Waves', 'Tropical', 215, '/placeholder.svg?height=200&width=200', '/placeholder.svg?height=1&width=1'),
('4', 'Mountain Echo', 'Folk Tales', 'Nature Sounds', 267, '/placeholder.svg?height=200&width=200', '/placeholder.svg?height=1&width=1'),
('5', 'City Lights', 'Urban Groove', 'Metro', 203, '/placeholder.svg?height=200&width=200', '/placeholder.svg?height=1&width=1'),
('6', 'Ocean Deep', 'Water Sounds', 'Aquatic', 289, '/placeholder.svg?height=200&width=200', '/placeholder.svg?height=1&width=1');
