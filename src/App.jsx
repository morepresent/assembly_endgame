import { useState, useEffect } from "react";
import Languages from "./components/Languages";
import WordRow from "./components/WordRow";
import Alphabets from "./components/Alphabets";
import { nanoid } from "nanoid";
import FarewellMessage from "./components/FarewellMessage";
function App() {
  // get the word from the api
  const [wordArray, setWordArray] = useState([]);
  function fetchWord() {
    fetch("https://random-word-api.herokuapp.com/word?number=1")
      .then((res) => res.json())
      .then((data) =>
        setWordArray(
          data[0].split("").map((letter) => ({
            id: nanoid(),
            letter: letter.toUpperCase(),
            isGuessed: false,
          }))
        )
      );
  }

  useEffect(() => {
    fetchWord();
  }, []);

  // guest's guess
  const [correctGuess, setCorrectGuess] = useState([]);
  const [wrongGuess, setWrongGuess] = useState([]);

  function handleGuess(letter) {
    const isCorrect = wordArray.some((w) => w.letter === letter);

    if (isCorrect) {
      setCorrectGuess((prev) => [...prev, letter]);
      setWordArray((prev) =>
        prev.map((w) => (w.letter === letter ? { ...w, isGuessed: true } : w))
      );
    } else {
      setWrongGuess((prev) => [...prev, letter]);
    }
  }

  // check if all letters are guessed
  const allGuessed = wordArray.every((w) => w.isGuessed);

  // check if all languages are dead
  const allLanguagesDead = wrongGuess.length >= 8;

  // new game

  function newGame() {
    setCorrectGuess([]);
    setWrongGuess([]);
    fetchWord();
  }

  return (
    <>
      <main>
        <h1>Assembly: Endgame</h1>
        <p>
          Guess the word in under 8 attempts to keep the programming world safe
          from Assembly!
        </p>

        {allGuessed ? (
          <div className="message win-message">
            <p>You Win! Well done!</p>
          </div>
        ) : allLanguagesDead ? (
          <div className="message lose-message">
            <p>Game Over! You lose! Better start learning Assembly!</p>
          </div>
        ) : wrongGuess.length > 0 ? (
          <FarewellMessage wrongGuess={wrongGuess} />
        ) : null}
        <Languages wrongGuess={wrongGuess} />
        <WordRow wordArray={wordArray} />
        {wrongGuess.length >= 8 && (
          <div className="correct-word">
            correct word: {wordArray.map((w) => w.letter).join("")}
          </div>
        )}
        <Alphabets
          handleGuess={handleGuess}
          correctGuess={correctGuess}
          wrongGuess={wrongGuess}
        />
        {(allGuessed || allLanguagesDead) && (
          <button className="new-game-button" onClick={newGame}>
            New Game
          </button>
        )}
      </main>
    </>
  );
}

export default App;
