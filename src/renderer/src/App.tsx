import { useState } from 'react'
import { resetDb } from './services/db.service'
import { selectFolder } from './services/folder.service'

function App(): React.JSX.Element {
  const [folderPath, setFolderPath] = useState<string | undefined>(undefined)

  const handleSelectFolder = async (): Promise<void> => {
    const response = await selectFolder()
    if (!response.ok) {
      setFolderPath(response.error.message)
      return
    }
    setFolderPath(response.data.folderData.folderPath)
  }

  const handleResetDb = async () => {
    await resetDb()
  }

  return (
    <div>
      <button onClick={handleSelectFolder}>Select Folder</button>
      <button onClick={handleResetDb}>Reset DB</button>
      {folderPath && <p>Selected: {folderPath}</p>}
    </div>
  )
}

export default App
