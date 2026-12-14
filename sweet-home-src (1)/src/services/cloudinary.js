// Cloudinary'ге сүрөт жүктөө (unsigned preset менен, сервер керек эмес)
const CLOUD = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const PRESET = import.meta.env.VITE_CLOUDINARY_PRESET

export const cloudinaryEnabled = Boolean(CLOUD && PRESET)

export async function uploadImage(file) {
  if (!cloudinaryEnabled) throw new Error('cloudinary_not_configured')
  const body = new FormData()
  body.append('file', file)
  body.append('upload_preset', PRESET)
  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD}/image/upload`, {
    method: 'POST',
    body
  })
  if (!res.ok) throw new Error('upload_failed')
  const data = await res.json()
  return data.secure_url
}
