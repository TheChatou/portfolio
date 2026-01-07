// import { DiagonalLens } from "../components/DiagonalLens";
import { Me } from "../sections/Me";
import { About } from "../sections/About";
import { Highlights } from "../sections/Highlights";
import { Oldies } from "../sections/Oldies";
import { Photography } from "../sections/Photography";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-black">
      {/* <DiagonalLens /> */}

      <main className="relative">
        <Me />
        <About />
        <Highlights />
        <Oldies />
        <Photography />
      </main>
    </div>
  );
}
