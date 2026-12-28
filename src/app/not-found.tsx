import Link from "next/link";
import { Sky } from "@/components/sky";
export default function NotFound() {
  return (
    <>
      <Sky title="Page not found" />
      <div className="wrap text-center">
        <Link className="textlink" href="/">
          Go to the homepage →
        </Link>
      </div>
    </>
  );
}
