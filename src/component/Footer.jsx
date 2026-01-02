const Footer = () => {
  return (
    <footer className="bg-[#1d1d1d] text-white px-6 md:px-16 py-12 mt-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-10">

        {/* Left Section */}
        <div>
          <h2 className="text-2xl font-bold text-green-500 mb-4">
            Nexcent
          </h2>
          <p className="text-gray-400 text-sm">
            Copyright © 2020 Nexcent Ltd.
          </p>
          <p className="text-gray-400 text-sm">
            All rights reserved
          </p>
        </div>

        {/* Right Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-3">Company</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-white cursor-pointer">About us</li>
              <li className="hover:text-white cursor-pointer">Blog</li>
              <li className="hover:text-white cursor-pointer">Contact us</li>
              <li className="hover:text-white cursor-pointer">Pricing</li>
              <li className="hover:text-white cursor-pointer">Testimonials</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-3">Support</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-white cursor-pointer">Help center</li>
              <li className="hover:text-white cursor-pointer">Terms of service</li>
              <li className="hover:text-white cursor-pointer">Legal</li>
              <li className="hover:text-white cursor-pointer">Privacy policy</li>
              <li className="hover:text-white cursor-pointer">Status</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-3">Stay up to date</h4>
            <div className="flex items-center bg-[#3a3a3a] rounded-md px-3 py-2">
              <input
                type="email"
                placeholder="Your email address"
                className="bg-transparent outline-none text-sm flex-1 placeholder-gray-400"
              />
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
