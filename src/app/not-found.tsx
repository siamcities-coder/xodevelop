import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md w-full rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-4 shadow-sm">
        <div className="text-4xl font-bold text-red-600">404</div>
        <h1 className="text-xl font-bold text-slate-900">ไม่พบหน้าที่ต้องการ</h1>
        <p className="text-sm text-slate-600">
          Page not found. Return to the XO Develop homepage.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-2.5 rounded-full bg-slate-900 text-white text-sm font-semibold hover:bg-red-600 transition-colors"
        >
          กลับหน้าแรก / Back Home
        </Link>
      </div>
    </div>
  );
}
