import KeywordList from "./KeywordList";

const ResultBox = ({ seoResult, setText }) => {
  const insertKeyword = (keyword) => {
    setText(prev => `${prev} ${keyword}`);
  };

  return (
    <div>
      <h2>Readability: {seoResult.readability}</h2>
      <h3>Suggestions:</h3>
      <ul>
        {seoResult.suggestions.map((sug, i) => <li key={i}>{sug}</li>)}
      </ul>
      <KeywordList keywords={seoResult.keywords} insertKeyword={insertKeyword} />
    </div>
  );
};

export default ResultBox;
