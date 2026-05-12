import { useState } from 'react'
import { selectFolder } from './services/folder.service'

function App(): React.JSX.Element {
  const [folderPath, setFolderPath] = useState<string | undefined>(undefined)

  const handleSelectFolder = async (): Promise<void> => {
    const response = await selectFolder()
    if (!response.ok) {
      setFolderPath(response.error.message)
      return
    }
    setFolderPath(response.data.folderName)
  }
  return (
    <div>
      <button onClick={handleSelectFolder}>Select Folder</button>
      {folderPath && <p>Selected: {folderPath}</p>}
    </div>
  )
}

export default App
