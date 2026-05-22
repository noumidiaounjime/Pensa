import { createClient } from '@supabase/supabase-js';
import 'dotenv/config';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function getTodos(code) {
  const { data, error } = await supabase
    .from('todo_lists')
    .select('todos')
    .eq('code', code);

  if (error) {
    console.error('Error fetching todos:', error);
    throw new Error(error.message);
  }

  return data[0]?.todos || [];
}

async function saveTodos(code, todos) {
  const { data: existing, error: selectError } = await supabase
    .from('todo_lists')
    .select('code')
    .eq('code', code);

  if (selectError) {
    console.error('Error checking for existing todos:', selectError);
    throw new Error(selectError.message);
  }

  if (existing.length === 0) {
    const { error: insertError } = await supabase
      .from('todo_lists')
      .insert({ code, todos, updated_at: new Date().toISOString() });
    
    if (insertError) {
      console.error('Error inserting todos:', insertError);
      throw new Error(insertError.message);
    }
  } else {
    const { error: updateError } = await supabase
      .from('todo_lists')
      .update({ todos, updated_at: new Date().toISOString() })
      .eq('code', code);

    if (updateError) {
      console.error('Error updating todos:', updateError);
      throw new Error(updateError.message);
    }
  }
  return true;
}

export { getTodos, saveTodos };
