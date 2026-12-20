import Logo from "./Logo.jsx";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-stone-200/70">
      <div className="container-page flex flex-col gap-6 py-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs space-y-2">
          <Logo />
          <p className="text-sm text-stone-500">Your first ₹500, without the scams. A trusted earning journey for students.</p>
        </div>

        <div className="grid grid-cols-2 gap-10 text-sm">
          <div className="space-y-2">
            <p className="font-semibold">Product</p>
            <a href="/#how" className="block text-stone-500 hover:text-ink">How it works</a>
            <a href="/#different" className="block text-stone-500 hover:text-ink">Why st. Gigs</a>
            <a href="/#employers" className="block text-stone-500 hover:text-ink">For brands</a>
          </div>
          <div className="space-y-2">
            <p className="font-semibold">Trust</p>
            <p className="text-stone-500">Verified brands</p>
            <p className="text-stone-500">Scam check on every gig</p>
            <p className="text-stone-500">Payment protection</p>
          </div>
        </div>
      </div>
      <div className="border-t border-stone-200/70">
        <p className="container-page py-4 text-xs text-stone-400">
          Built for st. Product Hackathon 2026 · Challenge 02: st. Gigs · All brands shown are fictional demo data.
        </p>
      </div>
    </footer>
  );
}
