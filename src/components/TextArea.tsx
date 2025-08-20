import React from "react";

interface TextAreaProps {
  text: string;
  onTextCopy: (txt: string) => void;
}

const TextArea: React.FC<TextAreaProps> = ({ text }) => {
  return <textarea readOnly value={text} id="text-area" dir="auto" />;
};

export default TextArea;
