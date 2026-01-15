import './style.css'
import * as THREE from 'three'
import NET from 'vanta/dist/vanta.net.min'

window.THREE = THREE

window.addEventListener('DOMContentLoaded', () => {
  NET({
    el: "#vanta-bg",
    THREE: THREE, // Also pass it explicitly just in case
    mouseControls: true,
    touchControls: true,
    gyroControls: false,
    minHeight: 200.00,
    minWidth: 200.00,
    scale: 1.00,
    scaleMobile: 1.00,
    color: 0x3f3fff,
    backgroundColor: 0x0,
    points: 12.00,
    maxDistance: 22.00,
    spacing: 16.00
  })

  const aiInput = document.querySelector('#ai-input')
  const sendBtn = document.querySelector('#send-btn')

  const handleSend = () => {
    const query = aiInput.value.trim()
    if (query) {
      console.log('Sending to AI:', query)
      // Future AI integration point
      aiInput.value = ''
      alert('Bericht verzonden! AI koppeling volgt later.')
    }
  }

  sendBtn.addEventListener('click', handleSend)
  aiInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend()
  })
})
