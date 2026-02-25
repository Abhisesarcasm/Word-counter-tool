import "./App.css";
import WordCounter from "./components/WordCounter";

function App() {
  return (
    <>
      <div className="main-wrapper flex justify-center w-full min-h-screen">
        {/* Word Counter Component */}
        <WordCounter />
      </div>
    </>
  );
}

export default App;
