import TypingGame from "../components/TypingGame";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <TypingGame />
      </main>
    </div>
  );
}
