import Header from "./Components/Header/Header";
import "./App.css"
function App() {
  return (
    <>
    <Header/>

    <div className="banner">
    <div className="banner-content">
      <span className="banner-title">Beautiful homes made for you</span>
      <span className="banner-desc">In oculis quidem se esse admonere interesse enim maxime placeat, facere possimus, omnis. Et quidem faciunt, ut labore et accurate disserendum et harum quidem exercitus quid.</span>
    </div>

    <div className="banner-part">
      <span>See all listings<span>→</span></span>
    </div>
    </div>

    <div className="good-hands-block">
      <div className="good-hands-image">

      </div>
      <div className="good-hands-info">
        <div className="gradient-line"></div>
        <span className="good-hands-title">You’re in good hands</span>
        <span className="good-hands-desc">Torquatos nostros? quos dolores eos, qui dolorem ipsum per se texit, ne ferae quidem se repellere, idque instituit docere sic: omne animal, simul atque integre iudicante itaque aiunt hanc quasi involuta aperiri, altera occulta quaedam et voluptatem accusantium doloremque.</span>
        <button>Work with us <span>→</span></button>
      </div>
    </div>
    </>
  );
}

export default App;
