-- Add user_id column to track ownership
ALTER TABLE public.assessments 
  ADD COLUMN user_id UUID REFERENCES auth.users(id);

-- Drop existing policies
DROP POLICY IF EXISTS "Anyone can create assessments" ON public.assessments;
DROP POLICY IF EXISTS "Assessments are viewable by everyone" ON public.assessments;

-- Create new policies requiring authentication and ownership
CREATE POLICY "Authenticated users can view all assessments" 
  ON public.assessments 
  FOR SELECT 
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can create own assessments" 
  ON public.assessments 
  FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own assessments" 
  ON public.assessments 
  FOR UPDATE 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own assessments" 
  ON public.assessments 
  FOR DELETE 
  USING (auth.uid() = user_id);