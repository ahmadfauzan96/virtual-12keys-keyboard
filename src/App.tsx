import "bootstrap/dist/css/bootstrap.min.css";

import React, { useRef, useState, type Ref } from "react";
import Header from "./components/Header.tsx";
import TextArea from "./components/TextArea.tsx";
import Keyboard from "./components/Keyboard.tsx";
import Footer from "./components/Footer.tsx";

const App: React.FC = () => {
  const [text, setText] = useState("");
  const keyboardRef: Ref<HTMLDivElement> = useRef(null);

  const textCopy = (txt: string) => {
    // TODO : Implement text copying (future updates)
    console.log(`Copied text: ${txt}`);
  };

  return (
    <div className="App">
      <Header />
      <TextArea text={text} onTextCopy={textCopy} />
      <Keyboard ref={keyboardRef} text={text} onTextChange={(text: string) => setText(text)} />
      <Footer />
    </div>
  );
};

export default App;
