const Alphabets = (props) => {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const correctStyle = {
    backgroundColor: "#10A85B",
  };

  const wrongStyle = {
    backgroundColor: "#FF0000",
  };

  return (
    <div className="alphabet-container">
      {alphabet.split("").map((letter) => (
        <button
          disabled={props.wrongGuess.length >= 8}
          className="alphabet-button"
          onClick={() => props.handleGuess(letter)}
          key={letter}
          style={
            props.correctGuess.includes(letter)
              ? correctStyle
              : props.wrongGuess.includes(letter)
              ? wrongStyle
              : null
          }
        >
          {letter}
        </button>
      ))}
    </div>
  );
};

export default Alphabets;
