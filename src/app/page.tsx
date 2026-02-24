'use client'

import { useState, useEffect, useRef } from 'react'
import QRCode from 'qrcode'

export default function Home() {
  const [url, setUrl] = useState('https://example.com')
  const [qrDataUrl, setQrDataUrl] = useState('')
  const [fgColor, setFgColor] = useState('#000000')
  const [bgColor, setBgColor] = useState('#ffffff')
  const [size, setSize] = useState(256)
  const [logo, setLogo] = useState('')
  const [logoSize, setLogoSize] = useState(50)
  const [errorLevel, setErrorLevel] = useState('M')
  const [loading, setLoading] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const generateQR = async () => {
    if (!url) return
    setLoading(true)
    try {
      const canvas = canvasRef.current
      if (!canvas) return

      await QRCode.toCanvas(canvas, url, {
        width: size,
        margin: 2,
        color: {
          dark: fgColor,
          light: bgColor
        },
        errorCorrectionLevel: errorLevel as 'L' | 'M' | 'Q' | 'H'
      })

      // Add logo if provided
      if (logo) {
        const ctx = canvas.getContext('2d')
        if (ctx) {
          const img = new Image()
          img.crossOrigin = 'anonymous'
          img.onload = () => {
            const logoPx = (size * logoSize) / 200
            const center = (size - logoPx) / 2
            ctx.fillStyle = bgColor
            ctx.fillRect(center - 2, center - 2, logoPx + 4, logoPx + 4)
            ctx.drawImage(img, center, center, logoPx, logoPx)
            setQrDataUrl(canvas.toDataURL('image/png'))
          }
          img.src = logo
        }
      } else {
        setQrDataUrl(canvas.toDataURL('image/png'))
      }
    } catch (err) {
      console.error(err)
    }
    setLoading(false)
  }

  const downloadQR = () => {
    if (!qrDataUrl) return
    const link = document.createElement('a')
    link.download = 'qrcode.png'
    link.href = qrDataUrl
    link.click()
  }

  const copyToClipboard = async () => {
    if (!qrDataUrl) return
    const blob = await fetch(qrDataUrl).then(r => r.blob())
    await navigator.clipboard.write([
      new ClipboardItem({ 'image/png': blob })
    ])
    alert('Copied to clipboard!')
  }

  useEffect(() => {
    generateQR()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <header className="p-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          QR Forge
        </h1>
        <p className="text-slate-400 mt-2">Professional QR Code Generator with Logo</p>
      </header>

      {/* Ad Banner Top */}
      <div className="max-w-4xl mx-auto mb-8 px-4">
        <div className="bg-slate-800/50 rounded-lg h-24 flex items-center justify-center text-slate-500 text-sm border border-slate-700">
          Advertisement Banner (Google AdSense)
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 pb-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div>
              <label className="block text-slate-300 mb-2 font-medium">URL or Text</label>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://yourwebsite.com"
                className="w-full p-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-300 mb-2 font-medium">Foreground</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                    className="w-12 h-12 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                    className="flex-1 p-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-slate-300 mb-2 font-medium">Background</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="w-12 h-12 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="flex-1 p-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-slate-300 mb-2 font-medium">Size: {size}px</label>
              <input
                type="range"
                min="128"
                max="1024"
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-slate-300 mb-2 font-medium">Logo URL (optional)</label>
              <input
                type="text"
                value={logo}
                onChange={(e) => setLogo(e.target.value)}
                placeholder="https://example.com/logo.png"
                className="w-full p-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
              />
              {logo && (
                <div className="mt-2">
                  <label className="block text-slate-400 text-sm mb-1">Logo Size: {logoSize}%</label>
                  <input
                    type="range"
                    min="10"
                    max="40"
                    value={logoSize}
                    onChange={(e) => setLogoSize(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-slate-300 mb-2 font-medium">Error Correction</label>
              <select
                value={errorLevel}
                onChange={(e) => setErrorLevel(e.target.value)}
                className="w-full p-3 bg-slate-800 border border-slate-700 rounded-lg text-white"
              >
                <option value="L">Low (7%)</option>
                <option value="M">Medium (15%)</option>
                <option value="Q">Quartile (25%)</option>
                <option value="H">High (30%)</option>
              </select>
            </div>

            <button
              onClick={generateQR}
              disabled={loading || !url}
              className="w-full py-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full font-bold text-lg text-white shadow-lg hover:scale-105 transition-all disabled:opacity-50"
            >
              {loading ? 'Generating...' : '✨ Generate QR Code'}
            </button>
          </div>

          {/* Output Section */}
          <div className="text-center">
            <div className="bg-white p-4 rounded-xl inline-block">
              <canvas ref={canvasRef} className="hidden" />
              {qrDataUrl ? (
                <img src={qrDataUrl} alt="QR Code" className="max-w-full" />
              ) : (
                <div className="w-64 h-64 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-400">QR Code will appear here</span>
                </div>
              )}
            </div>

            {qrDataUrl && (
              <div className="flex gap-4 justify-center mt-6">
                <button
                  onClick={downloadQR}
                  className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-full font-bold text-white transition-all"
                >
                  📥 Download PNG
                </button>
                <button
                  onClick={copyToClipboard}
                  className="px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-full font-bold text-white transition-all"
                >
                  📋 Copy
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Ad Banner Bottom */}
      <div className="max-w-4xl mx-auto mb-8 px-4">
        <div className="bg-slate-800/50 rounded-lg h-24 flex items-center justify-center text-slate-500 text-sm border border-slate-700">
          Advertisement Banner (Google AdSense)
        </div>
      </div>

      <footer className="text-center py-8 text-slate-500 text-sm">
        <p>Built by Cyrus 🤖 | Deploy your own at Vercel</p>
      </footer>
    </div>
  )
}
