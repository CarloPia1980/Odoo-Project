import React from "react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="text-center">
      <h2 className="text-3xl font-bold mb-4">404 — Page not found</h2>
      <p className="mb-6">We couldn't find the page you're looking for.</p>
      <Link to="/" className="inline-block px-4 py-2 border rounded hover:bg-gray-100">Go back home</Link>
    </section>
  );
}
