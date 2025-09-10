import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header cartCount={3} />
      <main className="flex-1 px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
}