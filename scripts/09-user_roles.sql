-- Create user_role ENUM type
CREATE TYPE user_role AS ENUM ('customer', 'admin');

-- Create user_profiles table
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name VARCHAR(255),
  avatar_url TEXT,
  role user_role DEFAULT 'customer' NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS for user_profiles
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow authenticated users to view their own profile" ON public.user_profiles
FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Allow authenticated users to update their own profile" ON public.user_profiles
FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Allow authenticated users to create their profile on signup" ON public.user_profiles
FOR INSERT WITH CHECK (auth.uid() = id);

-- Function to create a user profile on new user signup
CREATE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_profiles (id, full_name, avatar_url, role)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'avatar_url', 'customer');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to call the function on new user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Example Admin Policy (requires user_profiles table and role check)
-- This policy would allow admins to update any order status
-- You would add this to the 'orders' table policies
-- CREATE POLICY "Allow admins to update all orders" ON public.orders
-- FOR UPDATE USING (EXISTS (SELECT 1 FROM user_profiles WHERE user_profiles.id = auth.uid() AND user_profiles.role = 'admin'));
