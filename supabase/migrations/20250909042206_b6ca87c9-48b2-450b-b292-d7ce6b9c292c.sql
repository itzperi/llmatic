-- Fix security warning: Set search_path for functions
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE OR REPLACE FUNCTION public.cleanup_inactive_sessions()
RETURNS void AS $$
BEGIN
  DELETE FROM public.chat_sessions 
  WHERE last_activity < now() - interval '14 days';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;