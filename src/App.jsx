import "./App.css";
import Topbar from "./components/Topbar";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Model from "./components/Model";
import Results from "./components/Results";
import References from "./components/References";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="app">
      <Topbar />
      <Hero />
      <Problem />
      <Model />
      <Results />
      <References />
      <Footer />
    </div>
  );
}
