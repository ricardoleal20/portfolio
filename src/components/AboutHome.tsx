export function AboutHome() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <h2 id="about-title">About me</h2>
      <div>
        <p className="story">
          I started writing code as a physics student to see how atoms move. Since then, I’ve worked on
          factory schedules and insurance claims.
        </p>
        <p>
          These days, I split my time between leading engineers and writing code. I still run simulations at
          home, usually with a Siamese cat between me and the monitor.
        </p>
        <dl>
          <div>
            <dt>MSc in Computational Science and Applied Mathematics</dt>
            <dd>Universidad Internacional de La Rioja</dd>
          </div>
          <div>
            <dt>BSc in Physics</dt>
            <dd>Universidad Autónoma de Nuevo León</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
