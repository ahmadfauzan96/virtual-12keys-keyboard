import React from "react";
import { LANGUAGES } from "../data/languages";
import { Button, ButtonGroup } from "react-bootstrap";

interface LanguageMenuProps {
  language: string;
  toggleLanguages: (lang: string) => void;
}

const LanguageMenu: React.FC<LanguageMenuProps> = ({ language, toggleLanguages }) => {
  return (
    <ButtonGroup>
      {LANGUAGES.sort((a, b) => a.title.charCodeAt(0) - b.title.charCodeAt(0)).map(
        ({ title, value }) => (
          <Button
            key={value}
            lang={value}
            dir="auto"
            variant={language === value ? "success" : "info"}
            onClick={() => toggleLanguages(value)}
          >
            {title}
          </Button>
        )
      )}
    </ButtonGroup>
  );
};

export default LanguageMenu;
