const WordRow = (props) => {
  return (
    <ul className="word-row">
      {props.wordArray.map((letter) => (
        <li className="word-letter" key={letter.id}>
          {letter.isGuessed ? letter.letter : ""}
        </li>
      ))}
    </ul>
  );
};

export default WordRow;
