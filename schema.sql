-- Users
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  invite_code VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT TRUE
);

-- Albums
CREATE TABLE IF NOT EXISTS albums (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  release_date DATE,
  cover_url TEXT
);

-- Tracks
CREATE TABLE IF NOT EXISTS tracks (
  id SERIAL PRIMARY KEY,
  album_id INTEGER REFERENCES albums(id),
  title VARCHAR(255) NOT NULL,
  duration INTEGER, -- in seconds
  audio_url TEXT NOT NULL,
  track_number INTEGER,
  description TEXT
);

-- Playlists
CREATE TABLE IF NOT EXISTS playlists (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  created_by_user_id INTEGER REFERENCES users(id),
  playlist_type VARCHAR(50) DEFAULT 'user' -- 'curated' or 'user'
);

-- Playlist Tracks Junction
CREATE TABLE IF NOT EXISTS playlist_tracks (
  playlist_id INTEGER REFERENCES playlists(id),
  track_id INTEGER REFERENCES tracks(id),
  track_order INTEGER,
  PRIMARY KEY (playlist_id, track_id)
);

-- Collaborations
CREATE TABLE IF NOT EXISTS collaborations (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  creator_name VARCHAR(255) NOT NULL,
  description TEXT,
  submission_type VARCHAR(50), -- 'remix', 'variation', 'interpretation'
  audio_url TEXT NOT NULL,
  user_id INTEGER REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(50) DEFAULT 'pending' -- 'pending', 'approved', 'featured'
);

-- Forum Topics
CREATE TABLE IF NOT EXISTS forum_topics (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  created_by_user_id INTEGER REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Forum Replies
CREATE TABLE IF NOT EXISTS forum_replies (
  id SERIAL PRIMARY KEY,
  topic_id INTEGER REFERENCES forum_topics(id),
  content TEXT NOT NULL,
  created_by_user_id INTEGER REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Merchandise
CREATE TABLE IF NOT EXISTS merchandise (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  quantity_in_stock INTEGER DEFAULT 0,
  image_url TEXT,
  sku VARCHAR(100) UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders
CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  items JSONB NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  customer_email VARCHAR(255) NOT NULL,
  shipping_address TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'shipped', 'delivered'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
