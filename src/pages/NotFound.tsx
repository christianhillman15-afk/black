import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-white px-6 text-center">
      <div>
        <Logo className="mx-auto" />
        <p className="mt-8 font-display text-7xl font-extrabold tracking-tight text-ink-900">404</p>
        <h1 className="mt-3 font-display text-2xl font-bold text-ink-900">Page not found</h1>
        <p className="mt-2 text-ink-500">The page you're looking for doesn't exist or has moved.</p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link to="/" className="btn-primary">
            Back home
          </Link>
          <Link to="/app" className="btn-outline">
            Go to dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
