import { useState } from 'react'
import { Button } from './components/Button/Button.tsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main>
      <h1>sample-web-fe</h1>
      <Button label={`count is ${count}`} onClick={() => setCount((c) => c + 1)} />
    </main>
  )
}

export default App
