import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://cdeisokegpdpafuhdmhc.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNkZWlzb2tlZ3BkcGFmdWhkbWhjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcyOTA0ODMsImV4cCI6MjA5Mjg2NjQ4M30.H7e7ZhuHmwGBWkkp49Gft2CX1mblOmOroZrQfq8E050'

export const supabase = createClient(supabaseUrl, supabaseKey)
