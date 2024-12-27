import Link from "next/link";

export default function NotFound() {
  return (
    <div className="not-found-container">
      <div className="travel-bag-container">
        <div className="not-found-title">Oops!</div>
        <div className="not-found-sub">
          This page went on a journey of its own and no longer lives here. Try a
          different path or navigate
          <Link className="text-decoration-none" href="/dashboard"> dashboard</Link>.
        </div>
        {/* <div className="travel-bag">
          <TravelBag />
        </div> */}
      </div>
    </div>
  );
}
