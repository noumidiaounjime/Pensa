import fetch from 'node-fetch';

const supabaseUrl = "https://sgjcyhjffsvhwasfmzjk.supabase.co";      // replace
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNnamN5aGpmZnN2aHdhc2ZtemprIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg0ODU1ODEsImV4cCI6MjA5NDA2MTU4MX0.7IvNfXQ7Jjy0f7s0LPXmfb_FqQdp2T-uE0V-xxqO_ow";                     // replace
 
async function supabaseRequest(endpoint, options = {}) {
  const url = `${supabaseUrl}/rest/v1/${endpoint}`;
  const headers = {
    'apikey': supabaseAnonKey,
    'Authorization': `Bearer ${supabaseAnonKey}`,
    'Content-Type': 'application/json',
    'Prefer': 'return=representation',
  };
  const response = await fetch(url, { ...options, headers });
  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Supabase error ${response.status}: ${error}`);
  }
  if (response.status === 204) return null;
  return response.json();
}

export async function getTodos(code) {
  try {
    const data = await supabaseRequest(`todo_lists?code=eq.${code}&select=todos`);
    return data[0]?.todos || [];
  } catch (e) {
    console.error(e);
    return [];
  }
}

export async function saveTodos(code, todos) {
  try {
    const existing = await supabaseRequest(`todo_lists?code=eq.${code}&select=code`);
    if (existing.length === 0) {
      await supabaseRequest(`todo_lists`, {
        method: 'POST',
        body: JSON.stringify({ code, todos, updated_at: new Date().toISOString() })
      });
    } else {
      await supabaseRequest(`todo_lists?code=eq.${code}`, {
        method: 'PATCH',
        body: JSON.stringify({ todos, updated_at: new Date().toISOString() })
      });
    }
    return true;
  } catch (e) {
    console.error(e);
    return false;
  }
}
