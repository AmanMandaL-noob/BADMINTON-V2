
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://kqnvuqxdpvidsrpiwlvx.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtxbnZ1cXhkcHZpZHNycGl3bHZ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkyNzg3MDksImV4cCI6MjA4NDg1NDcwOX0.m-OmQ1oCLRvGs_zL3odQUuYm4o2FzMzFWmVas78QGeQ'; // Anon Key

export const supabase = createClient(supabaseUrl, supabaseKey);
