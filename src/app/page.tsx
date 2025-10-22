"use client";

import Button from "@/components/button";

export default function Home() {
  return (
    <main className="flex h-screen flex-col items-center justify-center text-center">
      <h1 className="text-5xl font-bold mb-4">
        🚀 Welcome to <span className="text-blue-600">Codeless</span>
      </h1>
      <p className="text-lg text-gray-600 max-w-xl mb-6">
        Build powerful AI-powered web apps — without writing a single line of code.
      </p>
      <Button onClick={() => alert("Let's build!")}>Get Started</Button>
    </main>
  );
}
