/**
 * To create this component:
 * 1. Create a new file named `App.js` in the `src` directory.
 * 2. Add the following code to the file.
 * 3. This component uses React Router for navigation and imports several page components.
 */

// Import necessary modules from react-router-dom and component pages
import { BrowserRouter, Route, Routes } from "react-router-dom";
import NavBar from "./components/navbar/Navbar";
import AboutUs from "./pages/AboutUs";
import Developers from "./pages/Developers";
import Footer from "./pages/Footer";
import Header from "./pages/Header";
import Join from "./pages/Join";
import NotesPage from "./pages/Notes";
import Partners from "./pages/Partners";
import Properties from "./pages/Properties";
import Subscribe from "./pages/Subscribe";

// A simple component for the main landing page
function HomePage() {
  return (
    <>
      <Header />
      <Partners />
      <Properties />
      <AboutUs />
      <Developers />
      <Join />
      <Subscribe />
    </>
  );
}

// The main App component
function App() {
  return (
    <>
      {/* Set up the browser router for navigation */}
      <BrowserRouter>
        {/* NavBar and Footer can be outside Routes to appear on every page */}
        <NavBar />
        <Routes>
          {/* Route for the home page */}
          <Route path="/" element={<HomePage />} />
          {/* You can add routes for other pages here */}
          <Route path="/properties" element={<Properties />} />
          <Route path="/developers" element={<Developers />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/notes" element={<NotesPage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

// Export the App component as the default export
export default App;