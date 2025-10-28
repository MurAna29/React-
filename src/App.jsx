import "./App.css";
import Header from "./components/Header/Header";
import TeachingSection from "./components/TeachingSection";
import ButtonSection from "./components/ButtonSection";
import IntroSection from "./components/IntroSection";
import TabSection from "./components/TabSection";
import FeedBackSection from "./components/FeedBackSection";
import { useState } from "react";
import EffectSection from "./components/EffectSection";

function App() {
  const [tab, setTab] = useState("effect");
  const [showHeader, setShowHeader] = useState(true);

  // setTimeout(() => {
  //   setShowHeader(false);
  // }, 3000);

  return (
    <>
      {showHeader && <Header />}
      <main>
        <IntroSection />
        <TabSection active={tab} onChange={(current) => setTab(current)} />

        {tab === "main" && (
          <>
            <TeachingSection />
            <ButtonSection />
          </>
        )}

        {tab === "feedback" && (
          <>
            <FeedBackSection />
          </>
        )}

        {tab === "effect" && (
          <>
            <EffectSection />
          </>
        )}
      </main>
    </>
  );
}

export default App;
