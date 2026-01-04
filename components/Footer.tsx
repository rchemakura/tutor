
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-indigo-400 mb-4">VReal Services</h3>
            <p className="text-gray-400 max-w-xs">
              Empowering American high school students to achieve academic excellence and secure placements at their dream universities.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">SAT/ACT Prep</a></li>
              <li><a href="#" className="hover:text-white">STEM Tutoring</a></li>
              <li><a href="#" className="hover:text-white">College Essays</a></li>
              <li><a href="#" className="hover:text-white">Financial Aid</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} VReal Services LLC. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
