import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://xyswqpsjnhhkmknzvbuq.supabase.co";
// export const supabaseUrl = "https://xyswqpsjnhhkmknzvbuq.supabase.co/rest/v1/";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh5c3dxcHNqbmhoa21rbnp2YnVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA1ODY3NzksImV4cCI6MjA5NjE2Mjc3OX0.JNzbu28K9OVX_VxIgM_qdygrB-SkmQ4acLJIi-EAKBc";
const supabase = createClient(supabaseUrl, supabaseKey);
export default supabase;
