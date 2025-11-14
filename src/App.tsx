import React, { useState } from 'react';
import './App.css';

function App() {
  const [prompt, setPrompt] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    // This is where the Firebase AI Logic will go.
    // For now, we'll just simulate a response.
    setLoading(true);
    setResponse('');

    // Incomplete code for the workshop

    setTimeout(() => {
      setResponse("Ah, a curious developer approaches the ancient mammoth... What secrets do you seek in this slide's markings? Tell me, and I shall share my wisdom. 🐘");
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1><span className="mammoth-icon">🐘</span> The Mammoth's DevFest Scribe</h1>
        <p>Your intelligent companion for DevFest Ahlen. Upload a slide, ask a question, and get wisdom from the ages.</p>
      </header>

      <div className="input-area">
        <textarea
          className="prompt-input"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask the mammoth to explain, summarize, or translate the slide..."
          rows={3}
        />

        <div
          className="file-uploader"
          onClick={() => document.getElementById('fileInput')?.click()}
        >
          <input
            type="file"
            id="fileInput"
            hidden
            accept="image/*"
            onChange={handleImageChange}
          />
          {imagePreview ? (
            <div className="file-preview">
              <img src={imagePreview} alt="Slide preview" />
            </div>
          ) : (
            <p>Click to upload a screenshot of a slide</p>
          )}
        </div>

        <button
          className="submit-button"
          onClick={handleSubmit}
          disabled={(!prompt && !image) || loading}
        >
          {loading ? 'Thinking...' : 'Ask the Mammoth'}
        </button>
      </div>

      {response && (
        <div className="response-area">
          <h2>The Mammoth's Wisdom:</h2>
          <p>{response}</p>
        </div>
      )}
    </div>
  );
}

export default App;
