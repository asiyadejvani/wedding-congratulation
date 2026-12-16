import { useState } from "react";
import Envelope from "./components/Envelope";
import Petals from "./components/Petals";
import Hero from "./components/Hero";
import Dua from "./components/Dua";
import Events from "./components/Events";
import Dance from "./components/Dance";
import Closing from "./components/Closing";
import MusicButton from "./components/MusicButton";

function App() {
  const [opened, setOpened] = useState(false);

  if (!opened) return <Envelope onOpen={() => setOpened(true)} />;

  return (
    <main className="page-in">
      <Petals />
      <MusicButton />
      <Hero />
      <Dua />
      <Events />
      <Dance />
      <Closing />
    </main>
  );
}

export default App;
