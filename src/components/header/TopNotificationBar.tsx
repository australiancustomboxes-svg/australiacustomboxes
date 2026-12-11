import React from "react";
import { Truck } from "lucide-react";

interface TopNotificationBarProps {
  message?: string;
}

export const TopNotificationBar: React.FC<TopNotificationBarProps> = ({
  message = "Free Shipping Across Australia · Low Minimums From 50 Boxes · 6–8 Day Turnaround · Friendly Customer Support · Easy Online Payment",
}) => {
  return (
    <div
      className="w-full"
      style={{ backgroundColor: "#0A3974" }}
    >
      <div className="site-container h-[36.72px] flex items-center text-white text-xs font-medium">
        <div
          className="top-notification-marquee min-w-0 flex-1 overflow-hidden"
        >
          <span className="sr-only">{message}</span>
          <div
            className="flex w-max animate-top-notification-marquee"
            aria-hidden="true"
          >
            {[0, 1, 2, 3].map((copy) => (
              <span
                key={copy}
                className="flex shrink-0 items-center gap-2 pr-8"
              >
                <Truck className="w-3.5 h-3.5 text-gold shrink-0" />
                <span className="tracking-wide whitespace-nowrap">
                  {message}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopNotificationBar;
