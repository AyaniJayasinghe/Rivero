import heroImage from "../assets/hero.jpeg";

function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="hero-text">
        <p>NEW COLLECTION</p>
        <h1>STYLE THAT SPEAKS</h1>
        <button>SHOP NOW</button>
      </div>
    </section>
  );
}

export default Hero;