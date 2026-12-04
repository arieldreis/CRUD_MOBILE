import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://aitdpxcelhuqgdnfwqnz.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFpdGRweGNlbGh1cWdkbmZ3cW56Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI1MjQ3NDUsImV4cCI6MjEwODEwMDc0NX0.7aguAfuihRisNoKGoiupbANPEv1hkVFCHuLmuXxGKDA';

// Exportamos a conexão para usar em qualquer tela do app
export const supabaseConnect = createClient(supabaseUrl, supabaseKey);