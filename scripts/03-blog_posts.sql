-- Create blog_posts table
CREATE TABLE blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  content TEXT NOT NULL, -- Markdown content
  author_id UUID REFERENCES auth.users(id), -- Link to Supabase auth users (optional, can be null for now)
  image_url TEXT,
  published_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS for blog_posts
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Enable read access for all users on blog_posts" ON public.blog_posts
FOR SELECT USING (true);
-- Admin policies for insert/update/delete will be added with user_roles

-- Seed some blog posts
INSERT INTO blog_posts (title, slug, content, image_url) VALUES
('The Art of Indian Pottery', 'art-of-indian-pottery', '# The Art of Indian Pottery\n\nIndian pottery is a rich and ancient craft, with traditions dating back thousands of years. From the vibrant blue pottery of Jaipur to the rustic terracotta of Molela, each region boasts unique styles and techniques.\n\n## History and Techniques\n\nPottery in India is not just about utility; it is an art form deeply intertwined with culture and spirituality. Traditional methods often involve hand-building, wheel-throwing, and intricate painting.\n\n## Famous Styles\n\n*   **Jaipur Blue Pottery:** Known for its distinctive blue and white patterns.\n*   **Terracotta:** Earthy and often unglazed, used for everyday items and religious figures.\n*   **Khurja Pottery:** Famous for its vibrant glazes and floral designs.\n\nDiscover more about these incredible crafts on Artisan Axis!', '/placeholder.svg?height=400&width=600'),
('Woven Wonders: The Story Behind Indian Bracelets', 'woven-wonders-indian-bracelets', '# Woven Wonders: The Story Behind Indian Bracelets\n\nIndian woven bracelets are more than just accessories; they are a testament to the country''s rich textile heritage and intricate craftsmanship. Each thread tells a story, often passed down through generations of artisans.\n\n## Materials and Symbolism\n\nThese bracelets are typically made from cotton, silk, or even metallic threads, often adorned with beads, mirrors, or tiny bells. They symbolize various aspects, from protection and good luck to marital status.\n\n## Crafting Process\n\nThe creation of a woven bracelet is a meticulous process, involving traditional looms or hand-weaving techniques. The patterns are often inspired by nature, religious motifs, or geometric designs.\n\nExplore our collection of unique woven bracelets and wear a piece of Indian tradition!', '/placeholder.svg?height=400&width=600');
