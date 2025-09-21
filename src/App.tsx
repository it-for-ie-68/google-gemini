import { useState, type ChangeEvent } from "react";
import { get_model_data } from "./model";

const storyInit =
  "ขอพบ วันจันทร์ นี้ ตอน 10 โมง ว่างมั้ย อยากปรึกษาเรื่องโปรเจค";

function App() {
  const [story, setStory] = useState(storyInit);
  const [gender, setGender] = useState("male");
  const [tone, setTone] = useState("very formal");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(
    e: ChangeEvent<HTMLTextAreaElement> | ChangeEvent<HTMLSelectElement>
  ) {
    if (e.target.name === "story") setStory(e.target.value);
    if (e.target.name === "gender") setGender(e.target.value);
    if (e.target.name === "tone") setTone(e.target.value);
  }

  function handleSubmit() {
    const textInstruction = `The writer is a ${gender} student. The tone should be ${tone}.`;
    const textPrompt = `Write an email to the advisor in Thai. The topic is [${story}].`;
    const { url, payload } = get_model_data(textPrompt, textInstruction);

    console.log(payload);

    setLoading(true);

    fetch(url, {
      method: "POST",
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then((res) => {
        setResponse(res.candidates[0].content.parts[0].text);
      })
      .finally(() => setLoading(false));
  }

  return (
    <div className="container">
      <h1>Write Email to Ajarn</h1>
      <kbd>Powered by Google Gimini</kbd>

      <article style={{ marginTop: "1rem" }}>
        <textarea
          name="story"
          value={story}
          onChange={handleChange}
          disabled={loading}
        />
        <div>
          <div>
            <label htmlFor="gender">Gender</label>
            <select name="gender" onChange={handleChange} disabled={loading}>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
          <div>
            <label htmlFor="tone">Tone</label>
            <select name="tone" onChange={handleChange} disabled={loading}>
              <option value="very formal">Very Formal</option>
              <option value="formal">Formal</option>
              <option value="casual">Casual</option>
              <option value="funny">Funny</option>
            </select>
          </div>
        </div>
        <button onClick={handleSubmit} disabled={loading} aria-busy={loading}>
          {loading ? "Loading" : "Submit"}
        </button>
      </article>
      {response && (
        <article style={{ marginTop: "1rem" }}>
          <h2>Answer</h2>
          <pre>{response}</pre>
        </article>
      )}
    </div>
  );
}

export default App;
