-- Enable Row Level Security for the products table
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Create a policy to allow anonymous users to select (read) products
CREATE POLICY "Enable read access for all users" ON public.products
FOR SELECT USING (true);
