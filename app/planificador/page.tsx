"use client";

import RandomMenuSection from "./planificador";

// Sen pantalla de login: entramos directamente como Andrea e Anxo (usuario "anxo").
export default function Home() {
  return (
    <main className="min-h-screen relative pb-20">
      <RandomMenuSection usuario="anxo" />
    </main>
  );
}
