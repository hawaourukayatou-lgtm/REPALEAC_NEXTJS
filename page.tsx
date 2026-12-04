
"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [year, setYear] = useState<number>(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <main className="container">

      <div className="logo">
        <img
          src="/Image/REPACLEAC-LOGO.webp"
          alt="Repaleac Logo"
        />
      </div>

      <div className="logo">REPALEAC</div>

      <span className="badge">
        🚧 Website Under Development
      </span>

      <h1>Something Great Is Coming</h1>

      <p>
        We're currently working on the Repaleac website.
        Our team is building something exciting.
        Please check back soon for the official launch.
      </p>

      <div className="footer">
        &copy; {year} Repaleac.
        All rights reserved.
      </div>

    </main>
  );
}
