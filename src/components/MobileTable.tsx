import React from 'react';

interface MobileTableProps {
  children: React.ReactNode;
  className?: string;
}

export const MobileTable: React.FC<MobileTableProps> = ({ children, className = "" }) => {
  return (
    <div className={`bg-card rounded-xl sm:rounded-2xl shadow-soft overflow-hidden ${className}`}>
      {/* Desktop view */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          {children}
        </table>
      </div>
    </div>
  );
};

interface MobileCardProps {
  children: React.ReactNode;
  className?: string;
}

export const MobileCard: React.FC<MobileCardProps> = ({ children, className = "" }) => {
  return (
    <div className={`lg:hidden bg-card rounded-xl shadow-soft p-4 border border-border hover:shadow-glow transition-smooth ${className}`}>
      {children}
    </div>
  );
};