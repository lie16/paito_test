/**
 * To create this component:
 * 1. Create a new file named `App.js` in the `src` directory.
 * 2. Add the following code to the file.
 * 3. This component uses React Router for navigation and imports several page components.
 */

// Import necessary modules from react-router-dom and component pages
import { BrowserRouter } from "react-router-dom";
import AboutUs from "./pages/AboutUs";
import NavBar from "./components/navbar/Navbar";
import Developers from "./pages/Developers";
import Footer from "./pages/Footer";
import Join from "./pages/Join";
import Loading from "./pages/Header";
import Partners from "./pages/Partners";
import Properties from "./pages/Properties";
import Subscribe from "./pages/Subscribe";

// The main App component
function App() {
  return (
    <>
      {/* Set up the browser router for navigation */}
      <BrowserRouter>
        {/* Render the navigation bar */}
        <NavBar />
        {/* Render the header/loading section */}
        <Loading />
        {/* Render the partners section */}
        <Partners />
        {/* Render the properties section */}
        <Properties />
        {/* Render the about us section */}
        <AboutUs />
        {/* Render the developers section */}
        <Developers />
        {/* Render the join section */}
        <Join />
        {/* Render the subscribe section */}
        <Subscribe />
        {/* Render the footer */}
        <Footer />
      </BrowserRouter>
    </>
  );
}

// Export the App component as the default export
export default App;