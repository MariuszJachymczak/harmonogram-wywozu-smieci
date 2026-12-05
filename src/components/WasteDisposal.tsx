import styles from "./styling/WasteDisposal.module.scss";

const ALBA_SCHEDULE_URL =
  "https://www.alba.com.pl/odbior_odpadow_wywoz_smieci/katy_wroclawskie";

const WasteDisposal = () => (
  <div className={styles.img}>
    <main className={styles.centerContainer}>
      <section
        aria-labelledby="schedule-heading"
        style={{
          maxWidth: "32rem",
          margin: "1rem",
          padding: "1.5rem",
          backgroundColor: "#fff",
          color: "#17212b",
          borderRadius: "0.75rem",
          lineHeight: 1.5,
        }}
      >
        <h1 id="schedule-heading">Harmonogram odbioru odpadów</h1>
        <p style={{ margin: "0.75rem 0" }}>
          Aktualne terminy dla Pietrzykowic, Smolca i pozostałych miejscowości
          w gminie Kąty Wrocławskie znajdziesz na stronie ALBA.
          Wybierz rok, rodzaj odpadów i typ zabudowy.
        </p>
        <a
          href={ALBA_SCHEDULE_URL}
          style={{ display: "inline-block", padding: "0.625rem 0", color: "#0645ad" }}
        >
          Sprawdź oficjalne harmonogramy ALBA
        </a>
      </section>
    </main>
  </div>
);

export default WasteDisposal;
