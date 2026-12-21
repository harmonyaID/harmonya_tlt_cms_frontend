import { useEffect, useState } from 'react'

// Turns a base64 data url into a blob url: browsers handle large data urls in
// <object>/<iframe> badly and may keep showing the previously loaded pdf.
const dataUrlToBlobUrl = (dataUrl: string): string => {
    const [meta, body = ''] = dataUrl.split(',')
    const mime = /data:([^;]+)/.exec(meta)?.[1] || 'application/pdf'
    const bytes = atob(body)
    const arr = new Uint8Array(bytes.length)
    for (let i = 0; i < bytes.length; i++) arr[i] = bytes.charCodeAt(i)
    return URL.createObjectURL(new Blob([arr], { type: mime }))
}

const PdfFrame = ({ src = '', title = '' }: { src?: string; title?: string }) => {
    const [url, setUrl] = useState('')

    useEffect(() => {
        if (!src.startsWith('data:')) {
            setUrl(src)
            return
        }
        let created = ''
        try {
            created = dataUrlToBlobUrl(src)
        } catch {
            setUrl(src)
            return
        }
        setUrl(created)
        return () => URL.revokeObjectURL(created)
    }, [src])

    if (!url) return null

    return (
        <iframe
            key={url}
            title={title || 'Preview PDF'}
            src={url}
            style={{ height: '80vh', width: '50vw', background: '#fff' }}
        />
    )
}

export default PdfFrame
