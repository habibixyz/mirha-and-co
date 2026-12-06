import { Suspense } from "react";
import RoutineQuiz from "@/components/RoutineQuiz";

export default function RoutinePage() {
  return (
    <Suspense fallback={null}>
      <RoutineQuiz />
    </Suspense>
  );
}