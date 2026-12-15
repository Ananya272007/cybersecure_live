import { Link } from "react-router-dom";
import { ShieldAlert } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#0F2537]/10 bg-[#EFECE6] text-[#0F2537]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <h3 className="font-serif text-lg font-bold">CyberSecure</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#0F2537]/75">
              An independent, plain-language public literacy initiative helping Indian citizens
              understand the Digital Personal Data Protection Act, 2023.
            </p>
          </div>

          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#0F2537]/60">
              Learn the Law
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-[#1D6F63] hover:underline">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link to="/understanding-the-act" className="hover:text-[#1D6F63] hover:underline">
                  Understanding the DPDP Act
                </Link>
              </li>
              <li>
                <Link to="/your-rights" className="hover:text-[#1D6F63] hover:underline">
                  Your 5 Citizen Rights &amp; Quiz
                </Link>
              </li>
              <li>
                <Link
                  to="/company-responsibilities"
                  className="hover:text-[#1D6F63] hover:underline"
                >
                  Companies &amp; Children's Rules
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#0F2537]/60">
              Cases &amp; Action
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/real-world-cases" className="hover:text-[#1D6F63] hover:underline">
                  Real-World Cases
                </Link>
              </li>
              <li>
                <Link to="/data-breaches" className="hover:text-[#1D6F63] hover:underline">
                  Data Breaches
                </Link>
              </li>
              <li>
                <Link to="/penalties" className="hover:text-[#1D6F63] hover:underline">
                  Penalties &amp; Board
                </Link>
              </li>
              <li>
                <Link to="/take-action" className="hover:text-[#1D6F63] hover:underline">
                  Take Action &amp; Checklist
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#1D6F63] hover:underline">
                  About the Project
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#C84B31]">
              Cyber Fraud Emergency
            </h4>
            <div className="mt-3 rounded-lg border border-[#C84B31]/25 bg-[#FAF8F5] p-3.5 text-sm">
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#C84B31]" />
                <div>
                  <p className="font-semibold text-[#0F2537]">
                    National Cyber Helpline: <span className="text-[#C84B31]">1930</span>
                  </p>
                  <p className="mt-1 text-xs text-[#0F2537]/75">
                    Report financial cyber fraud immediately at{" "}
                    <a
                      href="https://cybercrime.gov.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#1D6F63] underline"
                    >
                      cybercrime.gov.in
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#0F2537]/10 pt-6 text-xs leading-relaxed text-[#0F2537]/65">
          <p className="mb-1.5 font-medium text-[#0F2537]/80">
            © {new Date().getFullYear()} CyberSecure. Public Digital Privacy Awareness Initiative.
          </p>
          <strong>Educational Disclaimer:</strong> This website is an educational resource designed
          for public digital privacy awareness in India. It does not constitute formal legal advice,
          is not an official government complaint portal, and is not a substitute for consulting a
          qualified advocate.
        </div>
      </div>
    </footer>
  );
}
