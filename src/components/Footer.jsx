import React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Clock,
  ShieldCheck,
  ArrowRight,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { schoolInfo } from "../data/navigation";
import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-bsa-primary text-white py-12 md:py-10 pb-24 sm:pb-10 border-t-4 border-bsa-accent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* 1-Col Mobile, Balanced Tablet (md), 12-Column Laptop (lg) */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 lg:gap-10 pb-6 border-b border-white/15">

          {/* Column 1: School Identity */}
          <div className="col-span-2 md:col-span-12 lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white border-2 border-bsa-accent shadow-md flex items-center justify-center overflow-hidden shrink-0">
                <img
                  src={logo}
                  alt="EXCELLENT ACADEMY Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h4 className="text-xl font-extrabold text-white tracking-tight font-heading">
                  EXCELLENT ACADEMY
                </h4>
                <span className="text-xs font-extrabold text-bsa-accent tracking-widest uppercase flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-bsa-accent" />
                  Education With Ethics
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-gray-300 font-medium leading-relaxed pr-2 sm:pr-4 font-sans text-justify">
              EXCELLENT ACADEMY is recognized as the best school in Lalajot Mahulani, Bridgmanganj, Maharajganj, UP - 273157. Premier UP Board recognized English medium school dedicated to activity-based learning, conceptual clarity, and moral character in young minds.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="px-3 py-1 bg-bsa-accent/15 rounded-full text-xs font-extrabold text-bsa-accent border border-bsa-accent/40">
                Pre-Nursery to Class 10th
              </span>
            </div>



          </div>

          {/* Column 2: Quick Links */}
          <div className="col-span-1 md:col-span-3 lg:col-span-2 space-y-3 sm:space-y-5">
            <h5 className="text-sm sm:text-base font-extrabold text-white uppercase tracking-wider font-heading pb-1 border-b border-white/10 inline-block">
              Quick Links
            </h5>
            <ul className="space-y-4 text-xs sm:text-sm font-medium">
              <li>
                <Link
                  to="/"
                  className="text-gray-300 hover:text-bsa-accent transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-bsa-accent shrink-0" /> Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-gray-300 hover:text-bsa-accent transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-bsa-accent shrink-0" /> About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/facilities"
                  className="text-gray-300 hover:text-bsa-accent transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-bsa-accent shrink-0" /> Faculty &amp; Facilities
                </Link>
              </li>
              <li>
                <Link
                  to="/academics"
                  className="text-gray-300 hover:text-bsa-accent transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-bsa-accent shrink-0" /> Academics
                </Link>
              </li>
              <li>
                <Link
                  to="/course-details"
                  className="text-gray-300 hover:text-bsa-accent transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-bsa-accent shrink-0" /> Courses
                </Link>
              </li>
              <li>
                <Link
                  to="/admissions"
                  className="text-gray-300 hover:text-bsa-accent transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-bsa-accent shrink-0" /> Admissions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Explore */}
          <div className="col-span-1 md:col-span-3 lg:col-span-2 space-y-3 sm:space-y-5">
            <h5 className="text-sm sm:text-base font-extrabold text-white uppercase tracking-wider font-heading pb-1 border-b border-white/10 inline-block">
              Explore
            </h5>
            <ul className="space-y-4 text-xs sm:text-sm font-medium">
              <li>
                <Link
                  to="/admissions#admission-form"
                  className="text-gray-300 hover:text-bsa-accent transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-bsa-accent shrink-0" /> Student Login
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="text-gray-300 hover:text-bsa-accent transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-bsa-accent shrink-0" /> Photos
                </Link>
              </li>

              <li>
                <Link
                  to="/news"
                  className="text-gray-300 hover:text-bsa-accent transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-bsa-accent shrink-0" /> News
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-gray-300 hover:text-bsa-accent transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-bsa-accent shrink-0" /> Blog
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="text-gray-300 hover:text-bsa-accent transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-bsa-accent shrink-0" /> FAQ
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-300 hover:text-bsa-accent transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-bsa-accent shrink-0" /> Contact
                </Link>
              </li>

            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="col-span-2 md:col-span-6 lg:col-span-4 space-y-3 sm:space-y-5">
            <h5 className="text-sm sm:text-base font-extrabold text-white uppercase tracking-wider font-heading pb-1 border-b border-white/10 inline-block">
              School Desk
            </h5>
            <div className="space-y-3 text-xs sm:text-sm text-gray-300 font-medium">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-bsa-accent shrink-0 mt-0.5" />
                <span>{schoolInfo.address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-bsa-accent shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  {schoolInfo.phones.map((ph, idx) => (
                    <span key={idx}>{ph}</span>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-2.5 min-w-0">
                <Mail className="w-4 h-4 text-bsa-accent shrink-0 mt-0.5" />
                <div className="flex flex-col space-y-1 min-w-0">
                  {schoolInfo.emails.map((email, idx) => (
                    <a
                      key={idx}
                      href={`mailto:${email}`}
                      className="break-all hover:text-bsa-accent transition-colors"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-2.5 min-w-0">
                <Globe className="w-4 h-4 text-bsa-accent shrink-0 mt-0.5" />
                <a
                  href={schoolInfo.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all hover:text-bsa-accent transition-colors"
                >
                  excellentacademyschool.in
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-bsa-accent shrink-0 mt-0.5" />
                <span>{schoolInfo.timings}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom copyright & ERP Tech Pro attribution */}
        <div className="pt-3 sm:pt-4 pr-14 sm:pr-24 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-gray-300 font-medium text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} EXCELLENT ACADEMY. All Rights Reserved.
          </p>
          <p>
            Designed by{" "}
            <a
              href="https://erptechpro.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-bsa-accent hover:underline font-extrabold transition-colors"
            >
              ERP TECH PRO
            </a>
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
