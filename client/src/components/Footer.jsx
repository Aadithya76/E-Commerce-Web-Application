import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#f5f5f7] border-t border-[rgba(0,0,0,0.06)] mt-20">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-8 text-[12px] text-apple-gray">
          <div>
            <h4 className="text-apple-dark font-semibold mb-3">Shop</h4>
            <ul className="space-y-2">
              <li>Mac</li>
              <li>iPhone</li>
              <li>Watch</li>
            </ul>
          </div>
          <div>
            <h4 className="text-apple-dark font-semibold mb-3">Services</h4>
            <ul className="space-y-2">
              <li>Apple Music</li>
              <li>Apple Pay</li>
              <li>Support</li>
            </ul>
          </div>
          <div>
            <h4 className="text-apple-dark font-semibold mb-3">About</h4>
            <ul className="space-y-2">
              <li>Company</li>
              <li>Careers</li>
              <li>Press</li>
            </ul>
          </div>
          <div>
            <h4 className="text-apple-dark font-semibold mb-3">Legal</h4>
            <ul className="space-y-2">
              <li>Privacy</li>
              <li>Terms</li>
              <li>Accessibility</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 text-center text-[12px] text-apple-gray">
          <div className="mb-2"> Store</div>
          <div>© {new Date().getFullYear()} Your Store, Inc. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
