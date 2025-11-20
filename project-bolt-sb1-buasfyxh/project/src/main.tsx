import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Chat from './components/ChatPage.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Chat />
  </StrictMode>
);
