import { useSortingSession } from "./hooks/useSortingSession";
import { TopSection } from "./components/layout/TopSection";
import { BottomSection } from "./components/layout/BottomSection";
import { MiddleControls } from "./components/layout/MiddleControls";
import "./index.css";

export default function App() {
  const session = useSortingSession();

  return (
    <div className="app">
      <TopSection session={session} />
      <MiddleControls session={session} />
      <BottomSection session={session} />
    </div>
  );
}