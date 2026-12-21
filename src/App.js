
import './App.css';
import { BrowserRouter } from 'react-router-dom';

import AppRoutes from './Routers/AppRoutes';
import QuickEnquiry from './Components/QuickEnquiry';

function App() {
  return (
    <BrowserRouter>
      <div className="App">

        {/* Website Pages */}
        <AppRoutes />

        {/* Quick Enquiry available on all pages */}
        <QuickEnquiry />

      </div>
    </BrowserRouter>
  );
}

export default App;
