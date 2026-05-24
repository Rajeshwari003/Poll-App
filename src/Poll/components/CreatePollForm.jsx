import { useState } from "react";

export default function CreatePollForm({ onCreate }) {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);

  const updateOption = (idx, value) => {
    setOptions((prev) => prev.map((opt, i) => (i === idx ? value : opt)));
  };

  const addOption = () => setOptions((prev) => [...prev, ""]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanedQuestion = question.trim();
    const cleanedOptions = options.map((o) => o.trim()).filter(Boolean);
    onCreate(cleanedQuestion, cleanedOptions);
    setQuestion("");
    setOptions(["", ""]);
  };

  return (
    <section className="card">
      <h2>Create a Poll</h2>
      <form onSubmit={handleSubmit}>
        <label className="field">
          <span>Question</span>
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="What should we have for lunch?"
          />
        </label>

        {options.map((opt, idx) => (
          <label key={idx} className="field">
            <span>Option {idx + 1}</span>
            <input
              value={opt}
              onChange={(e) => updateOption(idx, e.target.value)}
              placeholder={`Option ${idx + 1}`}
            />
          </label>
        ))}

        <div className="row">
          <button type="button" className="btn secondary" onClick={addOption}>
            + Add Option
          </button>
          <button type="submit" className="btn primary">
            Create Poll
          </button>
        </div>
      </form>
    </section>
  );
}
