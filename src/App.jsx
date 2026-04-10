import styles from "./App.module.css";
import Header from "./components/Header";
import ListEleves from "./components/ListEleves";
import Footer from "./components/Footer";

function App() {
  return (
    <div className={styles.container}>
      <Header />
      <ListEleves />
      <Footer />
    </div>
  );
}

export default App;
