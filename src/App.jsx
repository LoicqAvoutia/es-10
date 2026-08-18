import { useState } from 'react'
import './App.css'
import { Maincontent } from './components/maincontent'
import { Header } from './components/header'

function App() {
  /*
  Esercizio 1: Tema Chiaro/Scuro (Livello Base)
Obiettivo: Creare un contesto globale per gestire il tema dell'applicazione e permettere a qualsiasi componente di leggere il tema e cambiarlo.

Cosa devi fare:

Crea un ThemeContext utilizzando createContext.

Crea un ThemeProvider che mantenga uno stato theme ('light' o 'dark') e una funzione toggleTheme per invertire lo stato.

Nel componente principale (App), avvolgi due componenti figli: Header e MainContent.

Usando useContext dentro Header o MainContent:

Cambia lo sfondo del contenitore (es. nero per dark, bianco per light).

Mostra un pulsante "Cambia Tema" che invoca toggleTheme.

💡 Suggerimento: Il valore passato al Provider sarà un oggetto: value={{ theme, toggleTheme }}.
  */
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Maincontent />
    </>
  )
}

export default App
