// import { DiagonalLens } from "../components/DiagonalLens";
import { Me } from "../sections/Me";
import { About } from "../sections/About";
import { Highlights } from "../sections/Highlights";
import { Oldies } from "../sections/Oldies";
import { Photography } from "../sections/Photography";
import { TranslateJokeButton } from "../components/Traductor";


export default function App() {
  return (
    <div className="min-h-screen bg-white text-black">
      {/* <DiagonalLens /> */}

      <main className="relative">
        <div className="fixed top-6 right-6 z-50">
          <TranslateJokeButton />
        </div>
        <Me />
        <About />
        <Highlights />
        <Oldies />
        <Photography />
      </main>
    </div>
  );
}
