import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Circle, Trash2, Plus, ListTodo, Shuffle } from "lucide-react";

const TodoList = () => {
  const [code, setCode] = useState("");
  const [isLogged, setIsLogged] = useState(false);
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  const fetchTodos = useCallback(async () => {
    if (!code) return;
    console.log("Fetching todos for code:", code);
    try {
      const res = await fetch(`/api/todo/${code}`);
      const data = await res.json();
      console.log("Fetched todos:", data.todos);
      setTodos(data.todos);
    } catch (e) {
      console.error("Fetch error:", e);
    }
  }, [code]);

  const saveTodos = async (updatedTodos) => {
    console.log("Saving todos for code:", code, updatedTodos);
    try {
      const res = await fetch(`/api/todo/${code}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ todos: updatedTodos }),
      });
      const data = await res.json();
      console.log("Save response:", data);
    } catch (e) {
      console.error("Save error:", e);
    }
  };

  useEffect(() => {
    if (isLogged && code) {
      console.log("User logged in with code:", code);
      fetchTodos();
      const interval = setInterval(fetchTodos, 3000);
      return () => clearInterval(interval);
    }
  }, [isLogged, code, fetchTodos]);

  const handleLogin = (e) => {
    if (e) e.preventDefault();
    if (code.trim()) {
      console.log("Manual login with code:", code);
      setIsLogged(true);
    }
  };

  const generateRandomCode = () => {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    console.log("Generated random code:", result);
    setCode(result);
    // Auto login after generating
    setIsLogged(true);
  };

  const addItem = () => {
    if (!newTodo.trim()) return;
    const item = {
      id: Math.random().toString(36).substr(2, 9),
      text: newTodo,
      completed: false,
      createdAt: Date.now(),
    };
    const next = [item, ...todos];
    setTodos(next);
    setNewTodo("");
    saveTodos(next);
  };

  const toggleItem = (id) => {
    const next = todos.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    setTodos(next);
    saveTodos(next);
  };

  const removeItem = (id) => {
    const next = todos.filter((t) => t.id !== id);
    setTodos(next);
    saveTodos(next);
  };

  if (!isLogged) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full border border-gray-100"
        >
          <h2 className="text-2xl font-bold mb-6 text-[#4d4844] flex items-center gap-2">
            <ListTodo className="text-[#ff5c5c]" />
            Shared Todo List
          </h2>
          <p className="text-gray-500 mb-6 text-sm">
            Enter a code or generate one to join/create a shared list.
          </p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toLowerCase())}
                placeholder="Enter unique code (e.g. project-x)"
                className="flex-1 p-4 rounded-xl border-2 border-gray-100 focus:border-[#ff5c5c] outline-none transition-all font-mono"
              />
              <button
                type="button"
                onClick={generateRandomCode}
                className="px-4 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all"
                title="Generate random code"
              >
                <Shuffle size={20} className="text-[#4d4844]" />
              </button>
            </div>
            <button
              type="submit"
              className="w-full bg-[#4d4844] text-white p-4 rounded-xl font-bold hover:bg-black transition-all"
            >
              Enter Dashboard
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-[#4d4844]">Tasks</h2>
          <p className="text-sm opacity-60">
            Code: <span className="font-mono font-bold uppercase">{code}</span>
          </p>
        </div>
        <button
          onClick={() => setIsLogged(false)}
          className="text-xs opacity-40 hover:opacity-100"
        >
          Leave List
        </button>
      </div>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addItem()}
          placeholder="What needs to be done?"
          className="flex-1 p-4 rounded-2xl bg-white shadow-sm border border-gray-100 outline-none focus:ring-2 focus:ring-[#ff5c5c]/20 transition-all text-lg"
        />
        <button
          onClick={addItem}
          className="bg-[#ff5c5c] text-white p-4 rounded-2xl shadow-lg hover:scale-105 active:scale-95 transition-all"
        >
          <Plus />
        </button>
      </div>

      <div className="space-y-3">
        <AnimatePresence>
          {todos.map((todo) => (
            <motion.div
              key={todo.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-50 group hover:shadow-md transition-all"
            >
              <button
                onClick={() => toggleItem(todo.id)}
                className={`transition-colors ${
                  todo.completed
                    ? "text-green-500"
                    : "text-gray-300 hover:text-gray-400"
                }`}
              >
                {todo.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
              </button>
              <span
                className={`flex-1 text-lg ${
                  todo.completed
                    ? "line-through opacity-40 italic"
                    : "text-[#4d4844]"
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => removeItem(todo.id)}
                className="opacity-0 group-hover:opacity-40 hover:!opacity-100 text-red-500 transition-opacity"
              >
                <Trash2 size={20} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
        {todos.length === 0 && (
          <div className="text-center py-20 bg-white/50 rounded-3xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400">All caught up! 🎉</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoList;