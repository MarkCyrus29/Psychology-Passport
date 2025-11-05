"use client";
import Header from "./Header";
import MobileHeader from "./MobileHeader";

export default function ResponsiveHeader() {
  return (
    <div className="sticky top-0 right-0 z-50">
      {/* Desktop Header - hidden on mobile */}
      <div className="hidden lg:block">
        <Header />
      </div>

      {/* Mobile Header - hidden on desktop */}
      <div className="block lg:hidden">
        <MobileHeader />
      </div>
    </div>
  );
}
