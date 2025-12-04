import react from "react";

import GeopoliticalEffectsDashboard from "./GeopoliticalEffectsDashboard";
import GeopoliticalEffectsAccordion from "./GeopoliticalEffectsAccordion";
import GeopoliticalEffectsGrid from "./GeopoliticalEffectsGrid";

function GeopoliticalMain() {
    return (
        <div className="font-sans bg-white text-gray-900">
            <GeopoliticalEffectsGrid />
            <GeopoliticalEffectsAccordion />
            <GeopoliticalEffectsDashboard />
        </div>
    );
}

export default GeopoliticalMain;
