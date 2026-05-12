import { useState } from 'react'

function App(): React.JSX.Element {
  const [folderPath, setFolderPath] = useState<string | null>(null)

  const handleSelectFolder = async (): Promise<void> => {
    const path = await window.api.selectFolder()
    if (path) setFolderPath(path)
  }
  return (
    <div>
      <button onClick={handleSelectFolder}>Select Folder</button>
      {folderPath && <p>Selected: {folderPath}</p>}
    </div>
  )
}

export default App
