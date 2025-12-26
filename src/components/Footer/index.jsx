import React from 'react';
import { FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-secondary pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-bold text-white mb-4">
              Panto
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              The advantage of hiring a workspace with us is that gives you comfortable service and all-around facilities.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-base font-semibold text-primary mb-6">
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Email Marketing
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Campaigns
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Branding
                </a>
              </li>
            </ul>
          </div>

          {/* Furniture */}
          <div>
            <h4 className="text-base font-semibold text-primary mb-6">
              Furniture
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Beds
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Chair
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                  All
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="text-base font-semibold text-primary mb-6">
              Follow Us
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a href="#" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                  <FiFacebook className="text-lg" /> Facebook
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                  <FiTwitter className="text-lg" /> Twitter
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                  <FiInstagram className="text-lg" /> Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            Copyright © 2023
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
              Terms & Conditions
            </a>
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
