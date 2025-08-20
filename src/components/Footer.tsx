import React from "react";

const Footer: React.FC = () => {
  function copyrightYear(createdYear: number) {
    const currentYear = new Date().getFullYear();
    return currentYear > createdYear
      ? createdYear + "-" + currentYear
      : currentYear === createdYear
      ? currentYear.toString()
      : "Not created yet.";
  }

  return (
    <footer>
      <p>
        Created with ❤️ by <a href="https://github.com/ahmadfauzan96">Ahmad Fauzan Bagaskoro</a>{" "}
        with the help of <a href="https://www.ibm.com/granite">IBM Granite</a> ©{" "}
        {copyrightYear(2025)}
      </p>
    </footer>
  );
};

export default Footer;
