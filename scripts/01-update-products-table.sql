-- Add new columns to products table
ALTER TABLE products
ADD COLUMN material VARCHAR(255),
ADD COLUMN stock_quantity INT DEFAULT 0 CHECK (stock_quantity >= 0);

-- Update existing products with material and stock_quantity (example data)
UPDATE products
SET
  material = CASE
    WHEN name LIKE '%Vase%' THEN 'Ceramic'
    WHEN name LIKE '%Scarf%' THEN 'Silk'
    WHEN name LIKE '%Elephant%' THEN 'Wood'
    WHEN name LIKE '%Saree%' THEN 'Cotton'
    WHEN name LIKE '%Diya%' THEN 'Brass'
    WHEN name LIKE '%Pottery%' THEN 'Ceramic'
    ELSE 'Mixed'
  END,
  stock_quantity = FLOOR(RANDOM() * 50) + 10; -- Random stock between 10 and 59
