import axios from "axios";
const InputBox = ({ text, setText, setSeoResult }) => {
  const handleSubmit = async () => {
    const res = await axios.post("http://localhost:5000/api/seo/analyze", { text });
    setSeoResult(res.data);
  };

  
  return (
    <div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows="8"
        cols="50"
        placeholder="Enter your content here..."
      />
      <button onClick={handleSubmit}>Analyze</button>
    </div>
  );
};

export default InputBox;
