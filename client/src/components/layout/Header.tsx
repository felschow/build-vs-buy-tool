import React from 'react';
import { Building2 } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-provectus-blue text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-4">
          {/* Logo Placeholder */}
          <div className="flex items-center justify-center w-12 h-12 bg-white rounded-lg">
            <Building2 className="w-8 h-8 text-provectus-blue" />
          </div>

          {/* Branding */}
          <div className="flex flex-col">
            <div className="text-sm font-semibold text-provectus-light-blue">
              PROVECTUS
            </div>
            <h1 className="text-2xl font-bold">
              Build vs Buy Assessment Tool
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
