import MainContent from "./components/Main";
import Sidebar from "./components/Sidebar";
export default function App() {
  return (
    <>
      <div className="flex animate-fadeIn duration-1000">
        <Sidebar />
        <MainContent />
      </div>
    </>
  );
}
