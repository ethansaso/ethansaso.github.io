import { useRef } from "react";
import Home from "./components/pages/Home";

function App() {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  return (
    <div
      ref={scrollRef}
      className="
        w-full h-dvh overflow-y-scroll text-base-content scroll-pt-30
      "
    >
      <Home scrollRef={scrollRef} />
    </div>
  );
}

export default App;
