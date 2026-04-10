import {createClient} from '@supabase/supabase-js'

const supabaseUrl = 'https://oqktqepybnhkauzgfbcz.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9xa3RxZXB5Ym5oa2F1emdmYmN6Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NTA5MDA4MywiZXhwIjoyMDkwNjY2MDgzfQ.DR-qGhN2BWjqvM9y8swIURdhmlE6nSEWcvFyw_4wY1g'


export const supabase = createClient(supabaseUrl, supabaseKey)