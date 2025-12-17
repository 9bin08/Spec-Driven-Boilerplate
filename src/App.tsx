import "./App.css";
import { AppProvider } from "./app/provider";
import { Layout } from "./app/layout";

function App() {
  return (
    <AppProvider>
      <Layout>
        <p>Start building your application here!</p>
      </Layout>
    </AppProvider>
  );
}

export default App;
