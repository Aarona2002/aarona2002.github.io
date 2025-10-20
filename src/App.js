import './App.css';
import logo from './logo.svg';
import About from './component/About';
// import Greet from './component/Greet';
import Footer from './component/Footer';
import Navbar from './component/Navbar';
// import Welcome from './component/Welcome';
import Profile from './component/Profile';
import Contact from './component/Contact';
import Portfolio from './component/Portfolio';


function App() {
  return (
    <div className="App">
      {/* <Greet />
      <Welcome /> */}
      <Navbar />

      {/* Added: Portfolio Pages */}
      <section id="profile">
        <Profile />
      </section>

      <section id="portfolio">
        <Portfolio />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="contact">
        <Contact />
      </section>

    {/* Footer */}
        <Footer />
    </div>
  );
}


export default App;
