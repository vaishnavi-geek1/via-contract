"use client";

import { TravelBag } from "@/components/svgs";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <main className="not-found-container">
          <div className="travel-bag-container">
            <div className="not-found-title">Oops!</div>
            <div className="not-found-sub">
              Something went wrong! Please try again later
            </div>
            <div className="travel-bag">
              <TravelBag />
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
