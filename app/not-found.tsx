import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#020818] flex items-center justify-center text-white">
      <div className="text-center">
        <h1
          style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "4rem", fontWeight: 700, color: "#00e5ff" }}
        >
          404
        </h1>
        <p className="text-slate-400 mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
          Page not found
        </p>
        <Link
          href="/"
          className="text-cyan-400 hover:text-cyan-300 transition-colors"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
