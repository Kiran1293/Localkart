import { useState } from 'react'
import { USE_MOCK } from '../../services/apiClient.js'

const MAX_BYTES = 1024 * 1024

// Preview only: the image is read in the browser. For production, send the file to the
// Python API as multipart/form-data and store the returned URL.
export default function ImageUpload({ image, onChange, label = 'Product image' }) {
  const [error, setError] = useState('')
  const pick = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > MAX_BYTES) {
      setError('Choose a JPG, PNG or WebP image under 1 MB.')
      e.target.value = ''
      return
    }
    setError('')
    const reader = new FileReader()
    reader.onload = () => onChange(reader.result)
    reader.readAsDataURL(file)
  }
  return (
    <div>
      <label className="field"><span>{label}</span><input type="file" accept="image/jpeg,image/png,image/webp" onChange={pick} /></label>
      {USE_MOCK && <p className="small muted">Preview only. The image is not uploaded to a server.</p>}
      {error && <p className="field-error" role="alert">{error}</p>}
      {image && <div className="upload-preview"><img src={image} alt="Preview of the chosen image" /><button type="button" className="btn btn-outline btn-sm" onClick={() => onChange('')}>Remove image</button></div>}
    </div>
  )
}
