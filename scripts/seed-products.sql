CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price NUMERIC(10, 2) NOT NULL,
  image_url TEXT,
  category VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

INSERT INTO products (name, description, price, image_url, category) VALUES
('Hand-Painted Ceramic Vase', 'A beautiful ceramic vase hand-painted with traditional Indian motifs. Perfect for home decor.', 45.99, '/placeholder.svg?height=400&width=300', 'Home Decor'),
('Embroidered Silk Scarf', 'Luxurious silk scarf with intricate Zardozi embroidery. A timeless accessory.', 79.50, '/placeholder.svg?height=400&width=300', 'Apparel'),
('Wooden Elephant Carving', 'Detailed hand-carved wooden elephant, symbolizing wisdom and strength. Ideal for gifting.', 32.00, '/placeholder.svg?height=400&width=300', 'Sculptures'),
('Block Print Cotton Saree', 'Traditional Indian cotton saree with vibrant hand block prints. Lightweight and elegant.', 88.75, '/placeholder.svg?height=400&width=300', 'Apparel'),
('Brass Diya Set', 'Set of 3 traditional brass diyas (oil lamps) for festive occasions and spiritual practices.', 25.00, '/placeholder.svg?height=400&width=300', 'Religious Items'),
('Jaipur Blue Pottery Plate', 'Exquisite decorative plate made with famous Jaipur blue pottery technique. Unique wall art.', 55.00, '/placeholder.svg?height=400&width=300', 'Home Decor');
