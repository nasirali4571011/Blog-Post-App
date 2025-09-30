import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <>
      {/* TOP FOOTER */}
      <div className="flex flex-col md:flex-row justify-between gap-12 p-10 bg-gray-50">
        {/* ABOUT */}
        <div className="flex-1 text-left">
          <h1 className="text-xl font-bold text-gray-700 mb-3">About</h1>
          <p className="text-sm text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum enim
            mollitia voluptates natus vitae, dignissimos saepe sequi voluptatum.
            Suscipit totam hic magni atque, corporis tempore?
          </p>
          <p className="text-sm mt-4">Email: nasir@example.com</p>
          <p className="text-sm">Phone: 03214934053</p>
        </div>

        {/* QUICK LINKS */}
        <div className="flex-1 text-left">
          <h1 className="text-xl font-bold text-gray-700 mb-3">Quick Links</h1>
          <ul className="flex flex-col gap-2 text-sm text-gray-700">
            <li>
              <Link to="/" className="hover:text-black">Home</Link>
            </li>
            <li>
              <Link to="/blogs" className="hover:text-black">Blogs</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-black">About</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-black">Contact</Link>
            </li>
          </ul>
        </div>

        {/* CATEGORIES */}
        <div className="flex-1 text-left">
          <h1 className="text-xl font-bold text-gray-700 mb-3">Categories</h1>
          <ul className="flex flex-col gap-2 text-sm text-gray-700">
            <li>
              <Link to="#" className="hover:text-black">Weather</Link>
            </li>
            <li>
              <Link to="#" className="hover:text-black">Lifestyle</Link>
            </li>
            <li>
              <Link to="#" className="hover:text-black">Technology</Link>
            </li>
            <li>
              <Link to="#" className="hover:text-black">News</Link>
            </li>
          </ul>
        </div>

        {/* FOLLOW US */}
        <div className="flex-1 text-left">
          <h1 className="text-xl font-bold text-gray-700 mb-3">Follow Us</h1>
          <ul className="flex flex-col gap-2 text-sm text-gray-700">
            <li>
              <Link to="#" className="hover:text-black">Instagram</Link>
            </li>
            <li>
              <Link to="#" className="hover:text-black">Twitter</Link>
            </li>
            <li>
              <Link to="#" className="hover:text-black">Facebook</Link>
            </li>
            <li>
              <Link to="#" className="hover:text-black">Linkedin</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* BOTTOM FOOTER */}
      <hr className="h-0.5 bg-gray-300 w-full" />
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 text-sm bg-gray-50">
        {/* LOGO + NAME */}
        <div className="flex items-center gap-2 mb-4 sm:mb-0">
          <img src={assets.logo} alt="Logo" className="h-6" />
          <p>
            Byte <span className="font-bold">Blog</span>
          </p>
        </div>

        {/* LEGAL LINKS */}
        <ul className="flex flex-col sm:flex-row gap-4 text-gray-600 text-xs text-left sm:text-center">
          <li>Privacy Policy</li>
          <li>Terms and Conditions</li>
          <li>© 2025 Nasir — All rights reserved</li>
        </ul>
      </div>
    </>
  );
};

export default Footer;
