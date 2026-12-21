import Link from "next/link";
import { ArrowRight } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <div className="wrap py-24 lg:py-40">
      <h1 className="text-[clamp(3rem,7vw,7rem)] leading-[0.95]"><span className="display">Van de kaart</span> <span className="serif block">gewaaid.</span></h1>
      <p className="mt-6 text-xl">Deze pagina bestaat niet (meer).</p>
      <Link href="/eilanden" className="textlink mt-4"><span>Terug naar de eilanden</span><ArrowRight /></Link>
    </div>
  );
}
