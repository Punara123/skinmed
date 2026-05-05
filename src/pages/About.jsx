function About() {
  return (
    <div style={{ maxWidth: 800, margin: "80px auto", padding: "0 30px", lineHeight: 1.8 }}>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 40, marginBottom: 20 }}>
        About SkinMed AI
      </h1>
      <p style={{ color: "var(--muted)", fontSize: 17 }}>
        SkinMed AI is an advanced skin disease detection platform powered by state-of-the-art
        machine learning. Our mission is to make dermatological guidance accessible to everyone,
        helping people identify skin conditions early and get the care they need.
      </p>
      <p style={{ color: "var(--muted)", fontSize: 17, marginTop: 20 }}>
        Our AI model has been trained on thousands of clinical images and achieves over 95%
        accuracy across 30+ common skin conditions. We are continuously improving our model
        to serve you better.
      </p>
    </div>
  );
}

export default About;