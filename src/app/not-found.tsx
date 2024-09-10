import Link from "next/link";
import Image from "next/image";
import NotFoundBG from "@/images/404.jpg";
import { TravelBag } from "@/components/svgs";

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
        <div className="travel-bag">
          <TravelBag />
        </div>
      </div>
    </div>
  );
}
