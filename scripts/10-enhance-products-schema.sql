-- Add product images table for multiple product photos
CREATE TABLE IF NOT EXISTS product_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  alt_text TEXT,
  is_primary BOOLEAN DEFAULT false,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add product variants table for sizes, colors, etc.
CREATE TABLE IF NOT EXISTS product_variants (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  variant_type TEXT NOT NULL, -- 'size', 'color', 'style', etc.
  variant_value TEXT NOT NULL, -- 'Small', 'Red', 'Modern', etc.
  price_adjustment DECIMAL(10,2) DEFAULT 0, -- Additional cost for this variant
  stock_quantity INTEGER DEFAULT 0,
  is_available BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add product tags table
CREATE TABLE IF NOT EXISTS product_tags (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  tag_name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Update reviews table to include more fields
ALTER TABLE reviews ADD COLUMN IF NOT EXISTS title TEXT;
ALTER TABLE reviews ADD COLUMN IF NOT EXISTS verified_purchase BOOLEAN DEFAULT false;
ALTER TABLE reviews ADD COLUMN IF NOT EXISTS helpful_count INTEGER DEFAULT 0;

-- Enable RLS on new tables
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_tags ENABLE ROW LEVEL SECURITY;

-- Create policies for product_images
CREATE POLICY "Anyone can view product images" ON product_images FOR SELECT USING (true);
CREATE POLICY "Only admins can manage product images" ON product_images FOR ALL USING (
  EXISTS (
    SELECT 1 FROM user_profiles 
    WHERE user_profiles.id = auth.uid() 
    AND user_profiles.role = 'admin'
  )
);

-- Create policies for product_variants
CREATE POLICY "Anyone can view product variants" ON product_variants FOR SELECT USING (true);
CREATE POLICY "Only admins can manage product variants" ON product_variants FOR ALL USING (
  EXISTS (
    SELECT 1 FROM user_profiles 
    WHERE user_profiles.id = auth.uid() 
    AND user_profiles.role = 'admin'
  )
);

-- Create policies for product_tags
CREATE POLICY "Anyone can view product tags" ON product_tags FOR SELECT USING (true);
CREATE POLICY "Only admins can manage product tags" ON product_tags FOR ALL USING (
  EXISTS (
    SELECT 1 FROM user_profiles 
    WHERE user_profiles.id = auth.uid() 
    AND user_profiles.role = 'admin'
  )
);

-- Insert sample data for existing products
INSERT INTO product_images (product_id, image_url, alt_text, is_primary, sort_order)
SELECT 
  id,
  image_url,
  'Product image',
  true,
  0
FROM products
WHERE image_url IS NOT NULL
ON CONFLICT DO NOTHING;

-- Insert sample variants for products
INSERT INTO product_variants (product_id, variant_type, variant_value, price_adjustment, stock_quantity)
SELECT 
  id,
  'Size',
  'Standard',
  0,
  stock_quantity
FROM products
ON CONFLICT DO NOTHING;

-- Insert sample tags
INSERT INTO product_tags (product_id, tag_name)
SELECT 
  id,
  'Handcrafted'
FROM products
ON CONFLICT DO NOTHING;

INSERT INTO product_tags (product_id, tag_name)
SELECT 
  id,
  'Artisan Made'
FROM products
ON CONFLICT DO NOTHING;
