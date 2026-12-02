import { useEffect, useState } from 'react'
import { supabase } from './lib/supabaseClient'

export default function App() {
  const [status, setStatus] = useState('Memeriksa koneksi...')
  const [data, setData] = useState(null)

  useEffect(() => {
    async function cek() {
      const { data, error } = await supabase.from('campaigns').select('*').limit(1)
      if (error) {
        setStatus('Gagal terhubung: ' + error.message)
      } else {
        setStatus('Berhasil terhubung ke Supabase!')
        setData(data)
      }
    }
    cek()
  }, [])

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>SEBARKAN</h1>
      <h2>Status: {status}</h2>
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  )
}
