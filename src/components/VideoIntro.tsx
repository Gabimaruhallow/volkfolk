'use client'

import { useState, useEffect } from 'react'

export default function VideoIntro() {
  const [showVideo, setShowVideo] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)
  const [showBranding, setShowBranding] = useState(false)

  useEffect(() => {
    // Check if user has already seen the intro in this session
    const hasSeenIntro = sessionStorage.getItem('voltfold-intro-seen')
    if (hasSeenIntro) {
      setShowVideo(false)
      return
    }

    // Show branding after video starts
    const brandingTimer = setTimeout(() => {
      setShowBranding(true)
    }, 500)

    // Start fade out after 2 seconds
    const fadeTimer = setTimeout(() => {
      setFadeOut(true)
    }, 2000)

    // Hide video completely after fade out animation (2.5 seconds total)
    const hideTimer = setTimeout(() => {
      setShowVideo(false)
      // Mark as seen in session storage
      sessionStorage.setItem('voltfold-intro-seen', 'true')
    }, 2500)

    return () => {
      clearTimeout(brandingTimer)
      clearTimeout(fadeTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  const handleSkip = () => {
    setFadeOut(true)
    setTimeout(() => {
      setShowVideo(false)
      sessionStorage.setItem('voltfold-intro-seen', 'true')
    }, 500)
  }

  if (!showVideo) return null

  return (
    <div 
      className={`fixed inset-0 z-50 bg-black flex items-center justify-center transition-all duration-500 ${
        fadeOut ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
      }`}
    >
      {/* Video Background */}
      <video
        autoPlay
        muted
        playsInline
        className="w-full h-full object-cover"
        onEnded={() => {
          setFadeOut(true)
          setTimeout(() => {
            setShowVideo(false)
            sessionStorage.setItem('voltfold-intro-seen', 'true')
          }, 500)
        }}
      >
        <source src="https://i.imgur.com/ygWa118.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Dark overlay for better text visibility */}
      <div className="absolute inset-0 bg-black/30"></div>
      
      {/* Branding Overlay */}
      <div className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-all duration-700 ${
        showBranding ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
      }`}>
        <div className="text-white text-center">
          {/* Logo/Icon */}
          <div className="mb-6">
            <div className="w-20 h-20 mx-auto bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-600/50">
              <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13.5 5.5c1.09 0 2-.91 2-2s-.91-2-2-2-2 .91-2 2 .91 2 2 2zM9.91 19.71l-1.92-9.38c-.13-.64-.69-1.1-1.34-1.1H4v2h2.47l1.92 9.38c.13.64.69 1.1 1.34 1.1h7.23c.65 0 1.21-.46 1.34-1.1l1.92-9.38H20v-2h-2.65c-.65 0-1.21.46-1.34 1.1l-1.92 9.38c-.13.64-.69 1.1-1.34 1.1H9.91z"/>
              </svg>
            </div>
          </div>
          
          {/* Brand Name */}
          <h1 className="text-5xl md:text-7xl font-bold mb-3 tracking-tight">
            Volt<span className="text-blue-400">Fold</span>
          </h1>
          
          {/* Tagline */}
          <p className="text-lg md:text-xl text-blue-100 font-light tracking-wide">
            Engineered Power. Seamless Design.
          </p>
          
          {/* Loading dots */}
          <div className="mt-8 flex justify-center space-x-2">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-75"></div>
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-150"></div>
          </div>
        </div>
      </div>
      
      {/* Skip button for users who want to skip */}
      <button
        onClick={handleSkip}
        className="absolute bottom-8 right-8 text-white/60 hover:text-white text-sm transition-colors pointer-events-auto"
      >
        Skip →
      </button>
      
      {/* Debug reset button - only visible in development */}
      {process.env.NODE_ENV === 'development' && (
        <button
          onClick={() => {
            sessionStorage.removeItem('voltfold-intro-seen')
            window.location.reload()
          }}
          className="absolute top-8 left-8 text-white/40 hover:text-white/60 text-xs transition-colors pointer-events-auto"
        >
          Reset Intro
        </button>
      )}
    </div>
  )
}