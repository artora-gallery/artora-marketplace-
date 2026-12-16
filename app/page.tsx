
export default function Home() {
  return ( 
    <main style={{
      background: "#f6f3ed",
      color: "#20201d",
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif"
    }}>
      <header style={{
        padding: "25px 7%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #dedbd3"
      }}>
        <h2 style={{
          letterSpacing: "7px",
          fontFamily: "Georgia"
        }}>ARTORA</h2>
        <span>DISCOVER　 ARTISTS　 SELL</span>
      </header>

      <section style={{
        padding: "100px 8%",
        maxWidth: "900px"
      }}>
        <p style={{letterSpacing: "4px"}}>
          ART WORTH LIVING WITH
        </p>

        <h1 style={{
          fontFamily: "Georgia",
          fontSize: "clamp(48px, 8vw, 85px)",
          fontWeight: "normal",
          lineHeight: 1.05
        }}>
          Find the art
          <br />
          that feels like you.
        </h1>

        <p style={{
          color: "#77756e",
          lineHeight: 2,
          maxWidth: "450px"
        }}>
          Discover original artwork and digital
          creations from independent artists
          around the world.
        </p>

        <a href="#collection" style={{
          display: "inline-block",
          background: "#20201d",
          color: "white",
          padding: "18px 28px",
          textDecoration: "none",
          marginTop: "20px"
        }}>
          EXPLORE ARTWORK 
        </a>
      </section>

      <section id="collection" style={{padding: "40px 8%"}}>
        <h2 style={{
          fontFamily: "Georgia",
          fontSize: "38px"
        }}>
          Discover the collection.
        </h2>
        <p>Original art. Independent artists. Worldwide inspiration.</p>
      </section>
    </main>
  );
}
