import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://eskfftmvwtrdzmbgywhu.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVza2ZmdG12d3RyZHptYmd5d2h1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgwNTAxMjksImV4cCI6MjA5MzYyNjEyOX0.yQJVdW32Jc3wHk9-XDfY69owgeH5oHqhh--KxKFvEqo';

export const supabase = createClient(supabaseUrl, supabaseKey);