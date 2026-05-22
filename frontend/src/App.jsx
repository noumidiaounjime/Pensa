import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Timer, ListTodo, CloudSun } from "lucide-react";
import Pomodoro from "./pages/Pomodoro";
import TodoList from "./pages/TodoList";
import Weather from "./pages/Weather";

const App = () => {
  const [currentPage, setCurrentPage] = useState("pomodoro");

  return (
    <div className="min-h-screen bg-[#fdf6e3] font-sans text-[#4d4844] selection:bg-[#ff5c5c]/20">
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-8 flex justify-between items-center pointer-events-none">
        <h1 className="text-2xl font-black tracking-tighter pointer-events-auto">
         PENSA
        </h1>

        <nav className="flex bg-white/80 backdrop-blur-md p-1.5 rounded-2xl shadow-lg border border-white/20 pointer-events-auto">
          <button
            onClick={() => setCurrentPage("pomodoro")}
            className={`p-3 rounded-xl transition-all ${
              currentPage === "pomodoro"
                ? "bg-[#4d4844] text-white shadow-md"
                : "hover:bg-gray-100"
            }`}
          >
            <Timer size={20} />
          </button>
          <button
            onClick={() => setCurrentPage("todo")}
            className={`p-3 rounded-xl transition-all ${
              currentPage === "todo"
                ? "bg-[#4d4844] text-white shadow-md"
                : "hover:bg-gray-100"
            }`}
          >
            <ListTodo size={20} />
          </button>
          <button
            onClick={() => setCurrentPage("weather")}
            className={`p-3 rounded-xl transition-all ${
              currentPage === "weather"
                ? "bg-[#4d4844] text-white shadow-md"
                : "hover:bg-gray-100"
            }`}
          >
            <CloudSun size={20} />
          </button>
        </nav>

        <div className="w-12 pointer-events-none" />
      </header>

      <main className="pt-32 pb-20 container mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {currentPage === "pomodoro" && <Pomodoro />}
            {currentPage === "todo" && <TodoList />}
            {currentPage === "weather" && <Weather />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="fixed bottom-6 left-0 right-0 text-center pointer-events-none">
        <p className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-20">
          Simplify Your Mind
        </p>
      </footer>
    </div>
  );
};

export default App;