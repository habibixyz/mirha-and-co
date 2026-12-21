import { Suspense } from "react";
import RoutineQuiz from "@/components/RoutineQuiz";
import AdSlot from "@/components/AdSlot";

export default function RoutinePage() {
  return (
    <>
      <Suspense fallback={null}>
        <RoutineQuiz />
      </Suspense>
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 20px 24px" }}>
        <AdSlot
          slot={process.env.NEXT_PUBLIC_ADSENSE_TOOLS_SLOT || process.env.NEXT_PUBLIC_ADSENSE_BLOG_SLOT}
          format="auto"
          minHeight={100}
        />
      </div>
    </>
  );
}