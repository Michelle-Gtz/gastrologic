import "./index.css";
import Header from "./components/header";
import MainContainer from "./mainContainer";
import Recipe from "./components/recipe";

function App() {
  return (
    <div className="min-h-screen bg-[#F8F8F8] flex items-start justify-center pt-12 px-4">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-[0_15px_35px_rgba(0,0,0,0.12),0_5px_15px_rgba(0,0,0,0.08)]">
        <Header />
        <MainContainer />
      </div>
      {/*<Recipe /> Keep the import at the top, but this component should not be here because everytime the app renders the recipe will be visible, in this case should be handled by the mainContainer component*/}
    </div>
  );
}

export default App;
