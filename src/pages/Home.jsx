import React from "react";
import Intro from "../components/Intro";
import Projects from "../components/Projects";
import Capabilities from "../components/Capabilities";
import Background from "../components/Background";
import Writing from "../components/Writing";

const Home = () => {
  return (
    <>
      <Intro />
      <Projects />
      <Capabilities />
      <Background />
      <Writing />
    </>
  );
};

export default Home;