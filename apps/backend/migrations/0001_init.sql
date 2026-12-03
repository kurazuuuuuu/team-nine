CREATE TABLE categories (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL UNIQUE,
  verification_level TEXT CHECK (verification_level IN ('low', 'medium', 'high')),
  default_retention_days INTEGER CHECK (default_retention_days > 0),
  sort_order INTEGER NOT NULL
);

INSERT INTO categories (id, label, verification_level, default_retention_days, sort_order) VALUES
  ('electronics', '電子機器', 'high', NULL, 1),
  ('valuables', '財布・貴重品', 'high', NULL, 2),
  ('clothing', '衣類・傘', 'low', NULL, 3),
  ('stationery', '文房具・書籍', 'low', NULL, 4),
  ('keys-cards', '鍵・カード', 'medium', NULL, 5),
  ('other', 'その他', NULL, NULL, 6);

CREATE TABLE items (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category_id TEXT NOT NULL REFERENCES categories (id),
  found_on TEXT NOT NULL CHECK (found_on IS date(found_on)),
  found_area TEXT NOT NULL,
  found_detail TEXT,
  description TEXT,
  storage_place TEXT,
  image_key TEXT,
  verification_level TEXT NOT NULL CHECK (verification_level IN ('low', 'medium', 'high')),
  status TEXT NOT NULL DEFAULT 'stored' CHECK (status IN ('stored', 'returned', 'disposed')),
  retention_until TEXT CHECK (retention_until IS NULL OR retention_until IS date(retention_until)),
  retention_note TEXT,
  created_at INTEGER NOT NULL DEFAULT (CAST(unixepoch('subsecond') * 1000 AS INTEGER)),
  updated_at INTEGER NOT NULL DEFAULT (CAST(unixepoch('subsecond') * 1000 AS INTEGER))
);

CREATE INDEX items_status_created_at ON items (status, created_at DESC);
CREATE INDEX items_category_id ON items (category_id);

CREATE TABLE claims (
  id TEXT PRIMARY KEY,
  item_id TEXT NOT NULL REFERENCES items (id),
  receipt_no TEXT NOT NULL UNIQUE CHECK (length(receipt_no) = 6),
  claimant_name TEXT,
  student_id TEXT,
  features TEXT,
  verification_answer TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'returned')),
  staff_message TEXT,
  created_at INTEGER NOT NULL DEFAULT (CAST(unixepoch('subsecond') * 1000 AS INTEGER)),
  decided_at INTEGER,
  returned_at INTEGER
);

CREATE INDEX claims_item_id ON claims (item_id);
CREATE INDEX claims_status_created_at ON claims (status, created_at DESC);
