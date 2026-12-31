import { Link } from 'react-router-dom';

export function SiteFooter() {
  return (
    <footer className="border-t border-[#E5DFD3] bg-[#F5F1E9] text-[#4E463C]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-serif text-2xl font-semibold text-[#231F1A]"
            >
              <img
                src="/weddingly-logo.png"
                alt=""
                className="w-8 h-8 rounded-sm object-cover shrink-0"
              />
              <span>Weddingly</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-[#62594E] max-w-xs">
              Reusable digital wedding invitations crafted for Bengali and English celebrations,
              each hosted on its own quiet, dedicated link.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-medium tracking-wider uppercase text-[#7D7264] mb-4">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[#231F1A] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/demo" className="hover:text-[#231F1A] transition-colors">
                  Mahi &amp; Suchi Demo
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#231F1A] transition-colors">
                  About the Service
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#231F1A] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium tracking-wider uppercase text-[#7D7264] mb-4">
              Sample Invitations
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/w/mahi-suchi" className="hover:text-[#231F1A] transition-colors">
                  Mahi &amp; Suchi · Classic
                </Link>
              </li>
              <li>
                <Link to="/w/rahim-sara" className="hover:text-[#231F1A] transition-colors">
                  Rahim &amp; Sara · Modern
                </Link>
              </li>
              <li>
                <Link to="/w/hasan-nusrat" className="hover:text-[#231F1A] transition-colors">
                  Hasan &amp; Nusrat · Traditional
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E5DFD3] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#73685B]">
          <p>&copy; {new Date().getFullYear()} Weddingly. All rights reserved.</p>
          <p>Bilingual digital wedding stationery &middot; Classic, Modern &amp; Traditional</p>
        </div>
      </div>
    </footer>
  );
}
