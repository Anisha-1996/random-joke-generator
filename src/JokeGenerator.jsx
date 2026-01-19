import { useEffect, useState } from "react";

const JokeGenerator = () => {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Function to fetch joke
  const fetchJoke = async (event) => {
    event.setLoading(true);
    setError("");

    try {
      const response = await fetch("https://official-joke-api.appspot.com/random_joke");
      if (!response.ok) {
        throw new Error("Failed to fetch joke");
      }
      const data = await response.json();
      setJoke(data);
    } catch (err) {
      setError("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  // Fetch joke when component mounts
  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="container">
      <h2>😂 Random Joke Generator</h2>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      {joke && !loading && (
        <div className="joke-box">
          <p><b>{joke.setup}</b></p>
          <p>{joke.punchline}</p>
        </div>
      )}

      <button onClick={fetchJoke}>Get New Joke</button>
    </div>
  );
};

export default JokeGenerator;