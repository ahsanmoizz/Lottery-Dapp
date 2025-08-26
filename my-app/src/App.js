import React from "react";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import Navbar from "./pages/NavBar";
import HeroSection from "./pages/HeroSection";
import Owner from "./pages/Owner";
import Participate from "./pages/Participate";
import Start from "./pages/Start";
import ParticipantsList from "./pages/ParticipantList";
import Winner from "./pages/Winner";
import PrizePool from "./pages/PrizePool";
import RequestRandomWinner from "./pages/Random";
import FeatureSection from "./pages/FeatureSection";
import Workflow from "./pages/Workflow";
import Footer from "./pages/Footer";


const App = () => {
  return (
    <Router>
      <Navbar />
      <HeroSection />
      <Switch>
      <Route path="/Owner" component={Owner } />
      <Route path="/Start" component={Start } />
      <Route path="/Participate" component={Participate } />
      <Route path="/ParticipantsList" component={ParticipantsList } />
      <Route path="/Winner" component={Winner } />
      <Route path="/PrizePool" component={PrizePool} />
      <Route path="/RequestRandomWinner" component={RequestRandomWinner} />
      </Switch>
      <FeatureSection />
      <Workflow />
      <Footer />
    </Router>
  );
};

export default App;
