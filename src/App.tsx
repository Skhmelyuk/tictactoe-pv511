import { Board } from "./components/Board"
import { Button } from "./components/Button"
import { Turn } from "./components/Turn"

function App() {

  return (
    <div className="game">
      <h1 className="title">Гра хрестики-нулики</h1>
      <Turn />
      <Board />
      <Button />
    </div>
  );
}

export default App;
