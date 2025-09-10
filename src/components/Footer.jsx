import { Twitter, Linkedin, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-10 bg-black text-white safe-bottom font-oswald">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <img src="../src/assets/ugrlogo.svg" alt="UGR" className="h-5 opacity-90" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-6">
          <div>
            <h4 className="text-[12px] font-semibold mb-3 opacity-90">
              Support
            </h4>
            <ul className="space-y-2 text-[12px] opacity-80">
              <li>
                <a href="#" className="hover:text-[#4AC742]">Military & First Responder Discount</a>
              </li>
              <li>
                <Link to="/warranty" className="hover:text-[#4AC742]">Warranty & Parts</Link>
              </li>
              <li>
                <Link to="/order-status" className="hover:text-[#4AC742]">Order Status Request</Link>
              </li>
              <li>
                <Link to="/find-installer" className="hover:text-[#4AC742]">Find Installer</Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#4AC742]">FAQ</Link>
              </li>
              <li>
                <Link to="/carb-eo-stickers" className="hover:text-[#4AC742]">CARB EO Stickers</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#4AC742]">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[12px] font-semibold mb-3 opacity-90">
              Company
            </h4>
            <ul className="space-y-2 text-[12px] opacity-80">
              <li>
                <Link to="/about" className="hover:text-[#4AC742]">About UGR</Link>
              </li>
              <li>
                <Link to="/wholesale" className="hover:text-[#4AC742]">Wholesale, Dealer</Link>
              </li>
              <li>
                <Link to="/ambassadors" className="hover:text-[#4AC742]">Ambassadors</Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-[#4AC742]">Careers</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[12px] font-semibold mb-3 opacity-90">
              Resources
            </h4>
            <ul className="space-y-2 text-[12px] opacity-80">
              <li>
                <Link to="/shipping-return-policy" className="hover:text-[#4AC742]">Shipping & Return Policy</Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#4AC742]">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/do-not-sell" className="hover:text-[#4AC742]">Do Not Sell My Personal Information</Link>
            </li>
          </ul>
        </div>

        <div>
          <ul className="space-y-2 text-[12px] opacity-80 mt-6 md:mt-0">
            <li>
              <Link to="/refund-policy" className="hover:text-[#4AC742]">Refund Policy</Link>
            </li>
            <li>
              <Link to="/terms-of-service" className="hover:text-[#4AC742]">Terms of Service</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <a
          href="#"
          aria-label="Twitter"
          className="w-8 h-8 rounded-full bg-[#4AC742] grid place-items-center text-white hover:bg-[#3D9F35]"
        >
          <Twitter className="w-4 h-4" />
        </a>
        <a
          href="#"
          aria-label="LinkedIn"
          className="w-8 h-8 rounded-full bg-[#4AC742] grid place-items-center text-white hover:bg-[#3D9F35]"
        >
          <Linkedin className="w-4 h-4" />
        </a>
        <a
          href="#"
          aria-label="YouTube"
          className="w-8 h-8 rounded-full bg-[#4AC742] grid place-items-center text-white hover:bg-[#3D9F35]"
        >
          <Youtube className="w-4 h-4" />
        </a>
      </div>

      <div className="mt-6 text-[11px] opacity-60">
        © 2025 UGR. All rights reserved.
      </div>
    </div>
  </footer>
);
}