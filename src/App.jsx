import styles from "./style";
import { Footer, Navbar, Hero, AboutUs, Menu, Reservation } from "./components";
import { bg1, bg2 } from "./assets";

const App = () => (
  <div className="w-full overflow-hidden ">

        <div className={`flex`}>
          <Navbar />
          
        </div>

        {/* <div className={`flex flex-col md:px-52 px-10`}>
          
        </div> */}
            

        <div className={`flex  justify-center md:px-52 px-10 h-[100vh]`}>
          <img 
            src={bg1} 
            alt="backgroud"
            className="w-full absolute inset-0 bg-contain z-[-100]"
            />
          
          
            <Hero />
        </div>

        <div className="bg-white md:px-52 px-10">
            <AboutUs />
            <Menu />
        </div>


          <Reservation />


        <div className="bg-white md:px-52 px-10">
            
        <Footer />
        </div>

  </div>
);

export default App;
