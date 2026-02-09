import desktopImg from "./assets/images/image-header-desktop.jpg";
import mobileImg from "./assets/images/image-header-mobile.jpg";

import "./App.css";

function App() {
  return (
    <div className="container">
      <div className="description">
        <h1>
          Get <span>insights</span> that help your business grow.
        </h1>
        <p>
          Discover the benefits of data analytics and make better decisions
          regarding revenue, customer experience, and overall efficiency.
        </p>
        <div className="awards">
          <div>
            <strong>10k+</strong>
            <span>companies</span>
          </div>
          <div>
            <strong>314</strong>
            <span>templates</span>
          </div>
          <div>
            <strong>12M+</strong>
            <span>queries</span>
          </div>
        </div>
      </div>
      <div className="image">
        <picture>
          <source
            srcSet={desktopImg}
            media="(min-width: 1024px)"
            type="image/jpg"
          />
          <source
            srcSet={mobileImg}
            media="(max-width: 1023px)"
            type="image/jpg"
          />
          <img src={desktopImg} alt="Image" />
        </picture>
      </div>
    </div>
  );
}

export default App;
