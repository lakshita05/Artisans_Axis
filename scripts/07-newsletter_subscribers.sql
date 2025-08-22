-- Create newsletter_subscribers table
CREATE TABLE newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS for newsletter_subscribers (only allow inserts from public, no reads/updates/deletes for public)
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public insert for newsletter subscription" ON public.newsletter_subscribers
FOR INSERT WITH CHECK (true);
