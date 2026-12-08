import React from "react";
import { FEATURE_CARDS } from "../../data/authifyData.js";

export function FeaturesGrid() {
  return (
    <section className="mt-28" id="features">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium border border-[#2563eb]/25 bg-[#dbe1ff]/60 text-[#003ea8] mb-2">
          <span>ENGINEERED FOR SECURITY</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#1b1b1e] mt-1">
          Built For Strict Production Demands
        </h2>
        <p className="text-[#434655] text-sm sm:text-base mt-2">
          Everything you need to authenticate users without sacrificing developer velocity.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FEATURE_CARDS.map((card) => (
          <div
            key={card.title}
            className={`glass-card interactive-card rounded-xl p-6 border border-[#e4e1e6] group ${card.hoverBorderClass}`}
          >
            <div
              className={`w-10 h-10 rounded-lg border flex items-center justify-center mb-4 transition-all ${card.iconWrapperClass}`}
            >
              <span className="material-symbols-outlined">{card.icon}</span>
            </div>
            <h3
              className={`text-base font-display font-semibold text-[#1b1b1e] mb-2 transition-colors ${card.hoverTitleClass}`}
            >
              {card.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#434655] leading-relaxed">{card.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}