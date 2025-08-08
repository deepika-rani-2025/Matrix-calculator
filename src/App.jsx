import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import store from './redux/Store'; 
import App from './App';
import Header from './components/Header';
import MatrixGenerator from './components/MatrixGenerator';
import Footer from './components/Footer';
import Homepage from './components/Homepage';
import 'bootstrap/dist/css/bootstrap.min.css';


const Container = document.getElementById('root');
const root = createRoot(Container);


root.render(
  <React.StrictMode>
    <Provider store={store}>
      <Homepage/>
      <Header/>
      <main className='main'>
      <MatrixGenerator/>
      </main>
      <Footer/>
    </Provider>
  </React.StrictMode>,
);


export default App;
