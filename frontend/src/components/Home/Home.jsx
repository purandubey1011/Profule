import Hero from "./Hero.jsx";
import Navbar from "../common/Navbar.jsx";
import Footer from "../common/Footer.jsx";
import Whatisfuel from "./Whatisfuel.jsx";
import ProtineShould from "./ProtineShould.jsx";
import Howitworks from "./Howitworks.jsx";
import BuiltForSpaces from "./BuiltForSpaces.jsx";
import MadeForPlaces from "./MadeForPlaces.jsx";
import MachineMovement from "./MachineMovement.jsx";
import WhyProFuel from "./WhyProFuel.jsx";
import FranchiseOpportunity from "./FranchiseOpportunity.jsx";

const Home = () => {
  return (
    <main className="relative w-full overflow-x-clip bg-black text-white">
      <Navbar />
      <Hero />
      <Whatisfuel />
      <ProtineShould />
      <Howitworks />
      <BuiltForSpaces />
      <MadeForPlaces />
      <MachineMovement />
      <WhyProFuel />
      <FranchiseOpportunity />
      <Footer />
    </main>
  );
};

export default Home;
