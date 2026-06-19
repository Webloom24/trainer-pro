import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const links = [
    { path: "/", label: "🏠 Inicio" },
    { path: "/clientes", label: "👤 Clientes" },
    { path: "/checkin", label: "📋 Check-in" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-dark-card border-t border-dark-input flex justify-around safe-area-inset-bottom">
      {links.map((link) => (
        <button
          key={link.path}
          onClick={() => navigate(link.path)}
          className={`flex-1 py-4 text-center text-sm font-medium transition ${
            location.pathname === link.path
              ? "text-brand-blue"
              : "text-gray-400 hover:text-gray-200"
          }`}
        >
          {link.label}
        </button>
      ))}
    </div>
  );
}

export default BottomNav;
