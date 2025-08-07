const KeywordList = ({ keywords, insertKeyword }) => {
  return (
    <div>
      <h3>Recommended Keywords:</h3>
      {keywords.map((keyword, i) => (
        <div className="keyword-item" key={i}>
          {keyword}
          <button onClick={() => insertKeyword(keyword)}>Insert</button>
        </div>
      ))}
    </div>
  );
};

export default KeywordList;
