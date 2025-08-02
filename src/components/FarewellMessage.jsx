const FarewellMessage = (props) => {
  const randomFarewell = [
    "Farewell",
    "Goodbye",
    "See you later",
    "Until next time",
    "Goodbye for now",
    "Farewell my friend",
    "Goodbye my friend",
  ];

  const randomEmoji = ["🫡", "👋", "😢", "💀", "🤣", "🤯", "🤷‍♂️"];

  const languages = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "Ruby",
  ];

  return (
    <div className="message">
      <p>
        {`${
          randomFarewell[Math.floor(Math.random() * randomFarewell.length)]
        } ${languages[props.wrongGuess.length - 1]} ${
          randomEmoji[Math.floor(Math.random() * randomEmoji.length)]
        }`}
      </p>
    </div>
  );
};

export default FarewellMessage;
