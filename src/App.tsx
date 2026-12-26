import { useEffect } from 'react';
import { useRoute } from './components/Link';
import Home from './pages/Home';
import Letter from './pages/Letter';
import Promises from './pages/Promises';
import ForgiveMe from './pages/ForgiveMe';

function App() {
  const path = useRoute();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [path]);

  switch (path) {
    case '/letter':
      return <Letter />;
    case '/promises':
      return <Promises />;
    case '/forgive-me':
      return <ForgiveMe />;
    default:
      return <Home />;
  }
}

export default App;
