-- Create reviews table
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE (product_id, user_id) -- A user can only review a product once
);

-- RLS for reviews
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Enable read access for all users on reviews" ON public.reviews
FOR SELECT USING (true);
CREATE POLICY "Allow authenticated users to insert reviews" ON public.reviews
FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Allow authenticated users to update their own reviews" ON public.reviews
FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Allow authenticated users to delete their own reviews" ON public.reviews
FOR DELETE USING (auth.uid() = user_id);
