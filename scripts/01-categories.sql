-- Create categories table
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL UNIQUE,
  slug VARCHAR(255) NOT NULL UNIQUE,
  description TEXT,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS for categories
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Enable read access for all users on categories" ON public.categories
FOR SELECT USING (true);

-- Seed some categories
INSERT INTO categories (name, slug, description, image_url) VALUES
('Pottery', 'pottery', 'Beautiful handcrafted pottery items.', '/placeholder.svg?height=300&width=400'),
('Paintings', 'paintings', 'Traditional and contemporary Indian paintings.', '/placeholder.svg?height=300&width=400'),
('Woven Bracelets', 'woven-bracelets', 'Hand-woven bracelets with intricate designs.', '/placeholder.svg?height=300&width=400'),
('Indian Handicrafts', 'indian-handicrafts', 'Diverse range of traditional Indian handicrafts.', '/placeholder.svg?height=300&width=400');

-- Add category_id to products table and link it
ALTER TABLE products
ADD COLUMN category_id UUID REFERENCES categories(id);

-- Update existing products with category_id (example, adjust as needed based on your seeded products)
-- You might need to manually map these or run a more sophisticated script
UPDATE products
SET category_id = (SELECT id FROM categories WHERE name = 'Pottery')
WHERE name LIKE '%Vase%';

UPDATE products
SET category_id = (SELECT id FROM categories WHERE name = 'Indian Handicrafts')
WHERE name LIKE '%Elephant%';

UPDATE products
SET category_id = (SELECT id FROM categories WHERE name = 'Paintings')
WHERE name LIKE '%Saree%'; -- Assuming saree is a painting or textile art

UPDATE products
SET category_id = (SELECT id FROM categories WHERE name = 'Pottery')
WHERE name LIKE '%Pottery%';

UPDATE products
SET category_id = (SELECT id FROM categories WHERE name = 'Indian Handicrafts')
WHERE name LIKE '%Diya%';

-- You can remove the old 'category' column if it's no longer needed after migration
-- ALTER TABLE products DROP COLUMN category;
