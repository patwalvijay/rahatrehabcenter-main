import { Button } from "@material-tailwind/react";
import { useState } from "react";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import { Outlet } from "react-router";
import WhatsappBtn from "./Components/WhatsappBtn";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Navbar />
      <Outlet />
      <WhatsappBtn number={"+918302102094"} />
      <Footer />
    </>
  );
}

export default App;
