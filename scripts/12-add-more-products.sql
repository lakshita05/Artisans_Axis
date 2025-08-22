-- Add more products to populate the new arrivals section
INSERT INTO products (name, description, price, image_url, category_id, material, stock_quantity) VALUES
-- Pottery items
('Blue Pottery Tea Set', 'Exquisite handcrafted blue pottery tea set from Jaipur, featuring traditional floral patterns. Perfect for serving guests or as a decorative piece.', 125.00, '/placeholder.svg?height=400&width=300', (SELECT id FROM categories WHERE name = 'Pottery'), 'Ceramic', 15),
('Terracotta Garden Planters', 'Set of 3 rustic terracotta planters with drainage holes. Hand-shaped by village artisans using traditional techniques passed down through generations.', 68.50, '/placeholder.svg?height=400&width=300', (SELECT id FROM categories WHERE name = 'Pottery'), 'Terracotta', 25),
('Glazed Ceramic Bowls Set', 'Beautiful set of 4 glazed ceramic bowls in earthy tones. Each bowl is unique with subtle variations that showcase the artisan\'s individual touch.', 89.99, '/placeholder.svg?height=400&width=300', (SELECT id FROM categories WHERE name = 'Pottery'), 'Ceramic', 20),

-- Paintings
('Madhubani Folk Art Canvas', 'Vibrant Madhubani painting on canvas depicting traditional motifs of nature and mythology. Created by women artists from Bihar using natural pigments.', 156.00, '/placeholder.svg?height=400&width=300', (SELECT id FROM categories WHERE name = 'Paintings'), 'Canvas & Natural Pigments', 8),
('Miniature Rajasthani Painting', 'Intricate miniature painting showcasing royal court scenes in traditional Rajasthani style. Painted with fine brushes using gold leaf accents.', 245.00, '/placeholder.svg?height=400&width=300', (SELECT id FROM categories WHERE name = 'Paintings'), 'Paper & Gold Leaf', 5),
('Warli Tribal Art Panel', 'Authentic Warli tribal art on wooden panel depicting daily life scenes. Created by tribal artists from Maharashtra using traditional white pigment.', 134.75, '/placeholder.svg?height=400&width=300', (SELECT id FROM categories WHERE name = 'Paintings'), 'Wood & Natural Pigments', 12),

-- Woven Bracelets
('Macrame Friendship Bracelets', 'Set of 5 colorful macrame friendship bracelets handwoven with cotton threads. Each bracelet features unique patterns and adjustable sizing.', 28.99, '/placeholder.svg?height=400&width=300', (SELECT id FROM categories WHERE name = 'Woven Bracelets'), 'Cotton Thread', 45),
('Silver Thread Bangles', 'Elegant set of 3 bangles woven with silver metallic threads and glass beads. Traditional design perfect for festive occasions and celebrations.', 67.50, '/placeholder.svg?height=400&width=300', (SELECT id FROM categories WHERE name = 'Woven Bracelets'), 'Silver Thread & Glass', 30),
('Hemp Cord Bracelets', 'Eco-friendly hemp cord bracelets with wooden beads and brass charms. Handcrafted by artisans committed to sustainable fashion practices.', 34.25, '/placeholder.svg?height=400&width=300', (SELECT id FROM categories WHERE name = 'Woven Bracelets'), 'Hemp & Wood', 35),

-- Indian Handicrafts
('Brass Incense Holder Set', 'Ornate brass incense holder set with intricate engravings. Includes stick holder, cone burner, and decorative tray. Perfect for meditation spaces.', 78.00, '/placeholder.svg?height=400&width=300', (SELECT id FROM categories WHERE name = 'Indian Handicrafts'), 'Brass', 22),
('Wooden Jewelry Box', 'Hand-carved wooden jewelry box with velvet lining and mirror. Features traditional Indian motifs and multiple compartments for organized storage.', 95.99, '/placeholder.svg?height=400&width=300', (SELECT id FROM categories WHERE name = 'Indian Handicrafts'), 'Sheesham Wood', 18),
('Copper Water Bottle', 'Traditional copper water bottle with Ayurvedic health benefits. Handcrafted with hammered texture and leak-proof design for daily use.', 42.50, '/placeholder.svg?height=400&width=300', (SELECT id FROM categories WHERE name = 'Indian Handicrafts'), 'Pure Copper', 40),
('Embroidered Table Runner', 'Luxurious table runner with intricate mirror work and thread embroidery. Handcrafted by skilled artisans from Rajasthan using traditional techniques.', 58.75, '/placeholder.svg?height=400&width=300', (SELECT id FROM categories WHERE name = 'Indian Handicrafts'), 'Cotton & Mirrors', 28),
('Marble Inlay Coaster Set', 'Set of 6 marble coasters with precious stone inlay work. Each coaster features floral patterns inspired by Taj Mahal\'s architectural beauty.', 112.00, '/placeholder.svg?height=400&width=300', (SELECT id FROM categories WHERE name = 'Indian Handicrafts'), 'Marble & Semi-precious Stones', 15),
('Bamboo Wind Chimes', 'Melodious bamboo wind chimes with hand-painted designs. Creates soothing sounds while adding natural beauty to gardens and balconies.', 36.99, '/placeholder.svg?height=400&width=300', (SELECT id FROM categories WHERE name = 'Indian Handicrafts'), 'Bamboo', 32),
('Leather Bound Journal', 'Handmade leather journal with handmade paper pages. Features traditional block printing on the cover and comes with a leather tie closure.', 48.50, '/placeholder.svg?height=400&width=300', (SELECT id FROM categories WHERE name = 'Indian Handicrafts'), 'Leather & Handmade Paper', 25);

-- Add product tags for the new products
INSERT INTO product_tags (product_id, tag_name)
SELECT p.id, 'New Arrival'
FROM products p
WHERE p.created_at >= NOW() - INTERVAL '1 day';

INSERT INTO product_tags (product_id, tag_name)
SELECT p.id, 'Handcrafted'
FROM products p
WHERE p.name IN (
  'Blue Pottery Tea Set', 'Terracotta Garden Planters', 'Glazed Ceramic Bowls Set',
  'Madhubani Folk Art Canvas', 'Miniature Rajasthani Painting', 'Warli Tribal Art Panel',
  'Macrame Friendship Bracelets', 'Silver Thread Bangles', 'Hemp Cord Bracelets',
  'Brass Incense Holder Set', 'Wooden Jewelry Box', 'Copper Water Bottle',
  'Embroidered Table Runner', 'Marble Inlay Coaster Set', 'Bamboo Wind Chimes',
  'Leather Bound Journal'
);

INSERT INTO product_tags (product_id, tag_name)
SELECT p.id, 'Eco-Friendly'
FROM products p
WHERE p.material IN ('Hemp & Wood', 'Bamboo', 'Terracotta', 'Pure Copper');

INSERT INTO product_tags (product_id, tag_name)
SELECT p.id, 'Traditional'
FROM products p
WHERE p.name LIKE '%Traditional%' OR p.name LIKE '%Folk%' OR p.name LIKE '%Tribal%' OR p.name LIKE '%Rajasthani%';

INSERT INTO product_tags (product_id, tag_name)
SELECT p.id, 'Gift Item'
FROM products p
WHERE p.name IN (
  'Blue Pottery Tea Set', 'Wooden Jewelry Box', 'Marble Inlay Coaster Set',
  'Macrame Friendship Bracelets', 'Embroidered Table Runner', 'Bamboo Wind Chimes'
);

-- Add some product images for the new products
INSERT INTO product_images (product_id, image_url, alt_text, is_primary, sort_order)
SELECT 
  p.id,
  p.image_url,
  CONCAT(p.name, ' - Main Image'),
  true,
  0
FROM products p
WHERE p.created_at >= NOW() - INTERVAL '1 day';

-- Add some additional images for select products
INSERT INTO product_images (product_id, image_url, alt_text, is_primary, sort_order)
SELECT 
  p.id,
  '/placeholder.svg?height=400&width=300&query=' || LOWER(REPLACE(p.name, ' ', '-')) || '-detail-view',
  CONCAT(p.name, ' - Detail View'),
  false,
  1
FROM products p
WHERE p.name IN ('Blue Pottery Tea Set', 'Madhubani Folk Art Canvas', 'Wooden Jewelry Box', 'Marble Inlay Coaster Set');

INSERT INTO product_images (product_id, image_url, alt_text, is_primary, sort_order)
SELECT 
  p.id,
  '/placeholder.svg?height=400&width=300&query=' || LOWER(REPLACE(p.name, ' ', '-')) || '-lifestyle',
  CONCAT(p.name, ' - Lifestyle Image'),
  false,
  2
FROM products p
WHERE p.name IN ('Terracotta Garden Planters', 'Bamboo Wind Chimes', 'Copper Water Bottle');

-- Add some product variants
INSERT INTO product_variants (product_id, variant_type, variant_value, price_adjustment, stock_quantity, is_available)
SELECT 
  p.id,
  'Size',
  'Small',
  -15.00,
  FLOOR(p.stock_quantity * 0.3),
  true
FROM products p
WHERE p.name IN ('Blue Pottery Tea Set', 'Glazed Ceramic Bowls Set', 'Embroidered Table Runner');

INSERT INTO product_variants (product_id, variant_type, variant_value, price_adjustment, stock_quantity, is_available)
SELECT 
  p.id,
  'Size',
  'Large',
  25.00,
  FLOOR(p.stock_quantity * 0.2),
  true
FROM products p
WHERE p.name IN ('Blue Pottery Tea Set', 'Glazed Ceramic Bowls Set', 'Embroidered Table Runner');

INSERT INTO product_variants (product_id, variant_type, variant_value, price_adjustment, stock_quantity, is_available)
SELECT 
  p.id,
  'Color',
  'Natural',
  0.00,
  FLOOR(p.stock_quantity * 0.6),
  true
FROM products p
WHERE p.name IN ('Hemp Cord Bracelets', 'Bamboo Wind Chimes', 'Leather Bound Journal');

INSERT INTO product_variants (product_id, variant_type, variant_value, price_adjustment, stock_quantity, is_available)
SELECT 
  p.id,
  'Color',
  'Dark Brown',
  5.00,
  FLOOR(p.stock_quantity * 0.4),
  true
FROM products p
WHERE p.name IN ('Wooden Jewelry Box', 'Leather Bound Journal');
