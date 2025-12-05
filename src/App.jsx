import "./App.css";
import Articles from "./components/Articles";
import CheckUser from "./components/CheckUser";
import EnglishSimulator from "./components/EnglishSimulator";
import SalaryList from "./components/SalaryList";
import CheckTicketType from "./components/Ticket";
import Cafe from "./components/Cafe";
function App() {
  return (
    <>
      <CheckUser />
      <CheckTicketType />
      <EnglishSimulator />
		<SalaryList/>
		<Articles/>
		<Cafe/>
    </>
  );
}

export default App;
