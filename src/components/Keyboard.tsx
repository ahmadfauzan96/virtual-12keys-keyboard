import React, { useState } from "react";
import { Container, Row, Button, ButtonGroup, Badge } from "react-bootstrap";
import { LANGUAGES } from "../data/languages";
import LanguageMenu from "./LanguageMenu";

interface KeyboardProps {
  text: string;
  onTextChange: (txt: string) => void;
  ref?: React.Ref<HTMLDivElement>;
}

const Keyboard: React.FC<KeyboardProps> = ({ text, onTextChange, ref }) => {
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [language, setLanguage] = useState("en");
  const languageData = LANGUAGES.find(({ value }) => value === language);

  const [keypadLayerIndex, setKeypadLayerIndex] = useState(0);

  const keypadLayers = languageData?.keypadLayoutLayers || [];
  const keypadLayer = keypadLayers[keypadLayerIndex] || {};

  const languageLayers = languageData?.languageLayoutLayers || [];
  const languageLayer = languageLayers[keypadLayerIndex] || {};

  const [keyCharacters, setKeyCharacters] = useState([""]);
  const [keyCharacterIndex, setKeyCharacterIndex] = useState(0);
  const [keyCharacter, setKeyCharacter] = useState("");

  const [toBeEditedText, setToBeEditedText] = useState(text);

  function toggleKeypadLayers() {
    // * Reset the key character index to 0 and key character to an empty string when toggling layers
    setKeyCharacterIndex(0);
    setKeyCharacter("");

    if (keypadLayerIndex < keypadLayers.length - 1) {
      setKeypadLayerIndex(keypadLayerIndex + 1);
    } else {
      setKeypadLayerIndex(0);
    }
  }

  function toggleCharacters(keyChars: string[]) {
    // * Toggle the characters from the selected key
    setKeyCharacters(prevKeyChars => {
      const newKeyChars = [...prevKeyChars];
      // * Remove the first element if it is an empty string
      if (newKeyChars[0] === "") {
        newKeyChars.splice(0, 1);
      }
      for (const char of keyChars) {
        if (!newKeyChars.includes(char)) {
          newKeyChars.push(char);
        }
      }
      return newKeyChars;
    });
    console.log(keyCharacters);
    console.log(keyChars[keyCharacterIndex]);

    setKeyCharacter(keyChars[keyCharacterIndex]);
    // * If the key character index is less than the length of key characters, increment it
    // * Otherwise, reset it to 0
    if (keyCharacterIndex < keyChars.length - 1) {
      setKeyCharacterIndex(keyCharacterIndex + 1);
    } else {
      setKeyCharacterIndex(0);
    }
    console.log(keyCharacter);

    // * add highlighted character to the text area after 3000ms
    setTimeout(() => {
      addCharacter(keyCharacter);
    }, 3000);
  }

  // TODO : Add a character
  function addCharacter(keyChar: string) {
    // * Update the text to be edited with the selected key character
    setToBeEditedText(prevText => prevText + keyChar);
    onTextChange(toBeEditedText);

    // * Reset the key character index and key character after 3000ms
    setKeyCharacterIndex(0);
    setKeyCharacter("");
    setKeyCharacters([""]);
  }

  // TODO : Delete a character
  function deleteCharacter(text: string) {
    // * Remove the last character from the text
    const newText = text.slice(0, -1);
    setToBeEditedText(newText);
    onTextChange(toBeEditedText);
  }

  return (
    <section className="keyboard" ref={ref}>
      {/* Buttons for copy and share (future updates) */}
      {showLanguageMenu && (
        <LanguageMenu language={language} toggleLanguages={(lang: string) => setLanguage(lang)} />
      )}

      {/* Keyboard layout with keys: characters, space, enter, delete, arrow keys */}
      <Container className="align-self-center">
        <Row lg={4} md={3} xs={1}>
          <ButtonGroup>
            <Button variant="primary" onClick={() => setShowLanguageMenu(isShown => !isShown)}>
              🌐
            </Button>
            <Button variant="info" onClick={() => toggleCharacters(languageLayer.key1)}>
              {keypadLayer?.key1}
            </Button>
            <Button variant="info" onClick={() => toggleCharacters(languageLayer.key2)}>
              {keypadLayer?.key2}
            </Button>
            <Button variant="info" onClick={() => toggleCharacters(languageLayer.key3)}>
              {keypadLayer?.key3}
            </Button>
            <Button variant="primary" onClick={() => deleteCharacter(text)}>
              ⌫
            </Button>
          </ButtonGroup>
        </Row>
        <Row lg={4} md={3} xs={1}>
          <ButtonGroup>
            <Button variant="primary">⇐</Button>
            <Button variant="info" onClick={() => toggleCharacters(languageLayer.key4)}>
              {keypadLayer?.key4}
            </Button>
            <Button variant="info" onClick={() => toggleCharacters(languageLayer.key5)}>
              {keypadLayer?.key5}
            </Button>
            <Button variant="info" onClick={() => toggleCharacters(languageLayer.key6)}>
              {keypadLayer?.key6}
            </Button>
            <Button variant="primary">⇒</Button>
          </ButtonGroup>
        </Row>
        <Row lg={4} md={3} xs={1}>
          <ButtonGroup>
            <Button variant="primary">⇑</Button>
            <Button variant="info" onClick={() => toggleCharacters(languageLayer.key7)}>
              {keypadLayer?.key7}
            </Button>
            <Button variant="info" onClick={() => toggleCharacters(languageLayer.key8)}>
              {keypadLayer?.key8}
            </Button>
            <Button variant="info" onClick={() => toggleCharacters(languageLayer.key9)}>
              {keypadLayer?.key9}
            </Button>
            <Button variant="primary">⇓</Button>
          </ButtonGroup>
        </Row>
        <Row lg={4} md={3} xs={1}>
          <ButtonGroup>
            <Button variant="primary">{language.toUpperCase()}</Button>
            <Button variant="info" onClick={toggleKeypadLayers}>
              {keypadLayer?.keyShift}
            </Button>
            <Button variant="info" onClick={() => toggleCharacters(languageLayer.key0)}>
              {keypadLayer?.key0}
            </Button>
            <Button variant="info" onClick={() => addCharacter(" ")}>
              ␣
            </Button>
            <Button variant="primary">↵</Button>
          </ButtonGroup>
        </Row>
      </Container>

      {keyCharacters[0] !== "" && (
        <Container>
          {keyCharacters.map(char => (
            <Badge key={char} bg={char === keyCharacter ? "success" : "primary"}>
              {char}
            </Badge>
          ))}
        </Container>
      )}
    </section>
  );
};

export default Keyboard;
