import { createClient } from '@supabase/supabase-js'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

if (!serviceRole) console.warn('SUPABASE_SERVICE_ROLE_KEY is not set. Server operations will fail without it.')

export const supabaseAdmin = createClient(url, serviceRole)

export default supabaseAdmin
