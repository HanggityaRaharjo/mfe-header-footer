const Footer = () => {
  return (
    <footer className="w-full border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
                M
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">
                MyApp
              </span>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-6 text-gray-500">
              Building simple, modern, and reliable digital experiences for
              everyone.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Quick Links</h3>

            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="/"
                  className="text-sm text-gray-500 transition hover:text-blue-600"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="text-sm text-gray-500 transition hover:text-blue-600"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  className="text-sm text-gray-500 transition hover:text-blue-600"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-sm text-gray-500 transition hover:text-blue-600"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Get in Touch
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-gray-500">
              <li>Email: support@myapp.com</li>
              <li>Phone: +62 812 3456 7890</li>
              <li>Location: Jakarta, Indonesia</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-6 sm:flex-row">
          <p className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} MyApp. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="/privacy"
              className="text-sm text-gray-500 transition hover:text-blue-600"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="text-sm text-gray-500 transition hover:text-blue-600"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
