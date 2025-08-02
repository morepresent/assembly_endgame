import React from "react";

const Languages = ({ wrongGuess }) => {
  const wrongGuessStyle = {
    backgroundColor: "gray",
    opacity: 0.5,
  };

  const languages = [
    { name: "HTML", color: "#E2680E", textColor: "#FFFFFF" },
    { name: "CSS", color: "#328BF1", textColor: "#FFFFFF" },
    { name: "JavaScript", color: "#F5EB12", textColor: "#000000" },
    { name: "React", color: "#2ED3E9", textColor: "#000000" },
    { name: "TypeScript", color: "#288FC6", textColor: "#FFFFFF" },
    { name: "Node.js", color: "#589137", textColor: "#FFFFFF" },
    { name: "Python", color: "#FED742", textColor: "#000000" },
    { name: "Ruby", color: "#D02B2B", textColor: "#FFFFFF" },
    { name: "Assembly", color: "#2C509F", textColor: "#FFFFFF" },
  ];

  return (
    <div className="language-container">
      {languages.map((lang, index) => {
        const isDead = index < wrongGuess.length;

        return (
          <div
            key={lang.name}
            className="language"
            style={
              isDead
                ? wrongGuessStyle
                : { backgroundColor: lang.color, color: lang.textColor }
            }
          >
            {isDead ? (
              <>
                <div className="wrong-guess-emoji">💀</div>
                <div>{lang.name}</div>
              </>
            ) : (
              <div>{lang.name}</div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Languages;
