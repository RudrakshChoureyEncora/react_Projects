import "./App.css";
import { StockProvider } from "./context/StockCon";
import PortfolioTracker from "./PortfolioTracker";

function App() {
  return (
    <StockProvider>
      <div className="App">
        <PortfolioTracker />
      </div>
    </StockProvider>
  );
}

export default App;
