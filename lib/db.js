import {createClient} from '@supabase/supabase-js';
export const db=()=>createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SERVICE_KEY,{auth:{persistSession:false}});
export const EDITIONS={java:{name:'Java Edition',color:'text-grass',bar:'bg-grass'},bedrock:{name:'Bedrock Edition',color:'text-lapis',bar:'bg-lapis'}};
export const TYPES=['Resource Pack','Texture Pack','Mod','Addon','Shader','Map','Modpack'];
