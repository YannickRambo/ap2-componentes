import { useState } from 'react';
import './App.css'
import Modal from './components/Modal/Modal';

function App() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <main className="app">
      <button className="button" onClick={() => setIsOpen(prev => !prev)}>Clique em mim</button>
      {isOpen && <Modal setIsOpen={setIsOpen} />}
    </main>
  );
}

export default App
