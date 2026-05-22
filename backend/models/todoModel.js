import fetch from 'node-fetch';
import 'dotenv/config';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

async function supabaseRequest(endpoint, options = {}) {
  const url = `${supabaseUrl}/rest/v1/${endpoint}`;
  const headers = {
    apikey: supabaseAnonKey,
    Authorization: `Bearer ${supabaseAnonKey}`,
    'Content-Type': 'application/json',
    Prefer: 'return=representation',
  };

  const response = await fetch(url, { ...options, headers });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Supabase error ${response.status}: ${error}`);
  }

  if (response.status === 204) return null;
  return response.json();
}

async function getTodos(code) {
  const data = await supabaseRequest(`todo_lists?code=eq.${code}&select=todos`);
  return data[0]?.todos || [];
}

async function saveTodos(code, todos) {
  const existing = await supabaseRequest(`todo_lists?code=eq.${code}&select=code`);

  if (existing.length === 0) {
    await supabaseRequest('todo_lists', {
      method: 'POST',
      body: JSON.stringify({ code, todos, updated_at: new Date().toISOString() }),
    });
  } else {
    await supabaseRequest(`todo_lists?code=eq.${code}`, {
      method: 'PATCH',
      body: JSON.stringify({ todos, updated_at: new Date().toISOString() }),
    });
  }

  return true;
}

export { getTodos, saveTodos };
