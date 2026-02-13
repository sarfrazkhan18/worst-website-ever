'use client'

import { useState, useEffect } from 'react'

// CAPTCHA emojis
const captchaEmojis = ['🌵', '🏴‍☠️', '🐪', '🧊', '🌊', '🏜️', '🐫', '🦎', '🌞', '🐚', '🐠', '🪨', '🌻', '🦀', '🐚', '🌴']

// Notification types
const notifications = [
  { icon: '🟠', app: 'Coinbase', text: 'ALERT: Bitcoin just mass-adopted sand as currency. Your portfolio is now 98% dune.', color: 'orange' },
  { icon: '🟣', app: 'Slack', text: '#general: @everyone The ship is stuck again. Newton says it\'s your fault.', color: 'purple' },
  { icon: '🔵', app: 'Discord', text: '🔔 @here New role unlocked: Desert Sailor (0 XP needed, 0 XP earned)', color: 'blue' },
  { icon: '📧', app: 'Email', text: 'Subject: Your Gobi Desert Shipping Confirmation — ETA: Never', color: 'green' },
  { icon: '🔔', app: 'LinkedIn', text: 'Optimus Robot endorsed you for: Getting Lost', color: 'yellow' },
  { icon: '📱', app: 'Instagram', text: 'Your desert selfie has 0 likes. Even the tumbleweeds are unimpressed.', color: 'orange' },
  { icon: '🐦', app: 'Twitter', text: 'TRENDING: #WorstWebsiteSurvivor - You are the chosen one!', color: 'blue' },
  { icon: '📺', app: 'YouTube', text: 'AD: "Learn to navigate deserts in 3 easy steps" - Video length: 847 hours', color: 'red' }
]

export default function Home() {
  const [confidence, setConfidence] = useState(99.9)
  const [workflowStep, setWorkflowStep] = useState(1)
  const [countdown, setCountdown] = useState(0)
  const [isBrightMode, setIsBrightMode] = useState(false)
  const [showCookieBanner, setShowCookieBanner] = useState(true)
  const [showClippyBubble, setShowClippyBubble] = useState(false)
  const [showAiSpinner, setShowAiSpinner] = useState(false)
  const [showAreYouSure, setShowAreYouSure] = useState(false)
  const [showRocket, setShowRocket] = useState(false)
  const [optimusStatus, setOptimusStatus] = useState('"Please... help me... I can\'t solve this..."')
  const [notifs, setNotifs] = useState<Array<{id: number, icon: string, app: string, text: string, color: string, spinning?: boolean, upsideDown?: boolean}>>([])
  const [shuffledNav, setShuffledNav] = useState([0, 1, 2, 3, 4, 5])
  const [captchaGrid, setCaptchaGrid] = useState(captchaEmojis)
  const [selectedTiles, setSelectedTiles] = useState<number[]>([])
  const [workflowProgress, setWorkflowProgress] = useState<number[]>([0, 0, 0, 0, 0])
  const [workflowStatus, setWorkflowStatus] = useState<string[]>(['INITIALIZING...', 'PENDING', 'PENDING', 'PENDING', 'PENDING'])
  const [workflowActive, setWorkflowActive] = useState<boolean[]>([true, false, false, false, false])

  const navItems = ['🏠 Home', '🚀 Mission', '🏴‍☠️ Ship', '🤖 Captcha', '👨‍🔬 Scientists', '🌙 Moon']

  // Workflow
  useEffect(() => {
    const messages: string[][] = [
      ['Initializing claw...', 'Calibrating grab...', 'Searching for UI elements...', 'FOUND ONE!'],
      ['Parsing desert sand granularity...', 'Analyzing tumbleweed patterns...', 'Calculating GPS fiction...', '43%... 43%... 43%...'],
      ['Loading Optimus...', 'Presenting impossible CAPTCHA...', 'Watching human suffer...', 'Almost there...'],
      ['Summoning scientists...', 'Loading roasts...', 'Maxing burn meters...', 'Final judgment pending...'],
      ['Preparing moon launch...', 'Booking SpaceX seat...', 'Writing LinkedIn post...', 'Ready for takeoff!']
    ]

    const interval = setInterval(() => {
      if (workflowStep <= 5) {
        setWorkflowProgress(prev => {
          const newProgress = [...prev]
          newProgress[workflowStep - 1] = Math.min(100, newProgress[workflowStep - 1] + Math.random() * 20)
          return newProgress
        })
        
        if (Math.random() < 0.1) {
          setWorkflowStatus(prev => {
            const newStatus = [...prev]
            newStatus[workflowStep - 1] = messages[workflowStep - 1][Math.floor(Math.random() * messages[workflowStep - 1].length)]
            return newStatus
          })
        }
        
        if (workflowProgress[workflowStep - 1] >= 100) {
          setWorkflowStep(prev => prev + 1)
          if (workflowStep < 5) {
            setWorkflowActive(prev => {
              const newActive = [...prev]
              newActive[workflowStep] = true
              return newActive
            })
          }
        }
      }
    }, 300)

    return () => clearInterval(interval)
  }, [workflowStep, workflowProgress])

  // Navigation shuffle
  useEffect(() => {
    const interval = setInterval(() => {
      setShuffledNav(prev => [...prev].sort(() => Math.random() - 0.5))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // Notification hell
  useEffect(() => {
    const interval = setInterval(() => {
      const notif = notifications[Math.floor(Math.random() * notifications.length)]
      const newNotif = {
        id: Date.now(),
        icon: notif.icon,
        app: notif.app,
        text: notif.text,
        color: notif.color,
        spinning: Math.random() < 0.2,
        upsideDown: Math.random() < 0.2
      }
      setNotifs(prev => [...prev.slice(-5), newNotif])
      
      setTimeout(() => {
        setNotifs(prev => prev.filter(n => n.id !== newNotif.id))
      }, 4500)
    }, 3500)

    return () => clearInterval(interval)
  }, [])

  // Countup timer
  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(prev => prev + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  // Handle CAPTCHA click
  const handleCaptchaClick = (index: number) => {
    setSelectedTiles(prev => [...prev, index])
    setConfidence(prev => Math.max(0, prev - 15))
    
    const statuses = [
      '"WRONG! Try again!"',
      '"That\'s not sand dunes in the ocean!"',
      '"Are you even trying?"',
      '"My circuits are melting!"',
      '"Please... I\'m begging you..."',
      '"ERROR: Human incompetence detected"'
    ]
    
    setOptimusStatus(statuses[Math.floor(Math.random() * statuses.length)])
    
    setTimeout(() => {
      setSelectedTiles([])
      setCaptchaGrid([...captchaGrid].sort(() => Math.random() - 0.5))
    }, 500)
    
    if (confidence <= 15) {
      setOptimusStatus('"You... you actually broke me. Congratulations?"')
    }
  }

  // Accept cookies
  const acceptCookies = () => setShowCookieBanner(false)
  
  // Decline cookies
  const declineCookies = () => {
    setShowCookieBanner(false)
    const newNotif = {
      id: Date.now(),
      icon: '🔴',
      app: 'Website',
      text: 'You declined cookies. Now you are 100% lost forever.',
      color: 'red'
    }
    setNotifs(prev => [...prev, newNotif])
  }

  // Clippy
  const showClippyHelp = () => setShowClippyBubble(true)
  const hideClippy = () => setShowClippyBubble(false)
  const clippyYes = () => {
    setShowClippyBubble(false)
    setShowAiSpinner(true)
    setTimeout(() => {
      setShowAiSpinner(false)
      const newNotif = {
        id: Date.now(),
        icon: '💥',
        app: 'SYSTEM',
        text: 'ERROR: Help function also lost in desert. Sorry!',
        color: 'red'
      }
      setNotifs(prev => [...prev, newNotif])
    }, 3000)
  }

  // Dark mode
  const toggleBrightMode = () => setIsBrightMode(prev => !prev)

  // Share to LinkedIn
  const shareToLinkedIn = () => {
    setShowRocket(true)
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        const newNotif = {
          id: Date.now() + i,
          icon: '📢',
          app: 'AIR HORN',
          text: '🎺 WAHOO! 🎺',
          color: 'yellow'
        }
        setNotifs(prev => [...prev, newNotif])
      }, i * 300)
    }
    setTimeout(() => window.location.reload(), 5000)
  }

  // Are you sure
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (Math.random() < 0.15) {
        e.preventDefault()
        setShowAreYouSure(true)
      }
    }
    
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  const stayOnPage = () => {
    setShowAreYouSure(false)
    const newNotif = {
      id: Date.now(),
      icon: '😊',
      app: 'Website',
      text: 'Good choice! Stay forever!',
      color: 'green'
    }
    setNotifs(prev => [...prev, newNotif])
  }

  const leavePage = () => {
    setShowAreYouSure(false)
    const newNotif = {
      id: Date.now(),
      icon: '😢',
      app: 'Website',
      text: 'You can\'t leave! It\'s too late!',
      color: 'red'
    }
    setNotifs(prev => [...prev, newNotif])
    setTimeout(() => setShowAreYouSure(true), 1000)
  }

  return (
    <main className={isBrightMode ? 'bright-mode' : ''}>
      {/* Skip Link */}
      <a href="#footer" className="skip-link">Skip to Content →</a>
      
      {/* Cookie Banner */}
      {showCookieBanner && (
        <div className="cookie-banner">
          <h2>🍪 COOKIE CONSENT</h2>
          <p>We use cookies to track your journey through the Gobi Desert, analyze your CAPTCHA failures, and share your data with Isaac Newton. By clicking accept, you agree to everything forever.</p>
          <button className="cookie-accept" onClick={acceptCookies}>ACCEPT</button>
          <button className="cookie-decline" onClick={declineCookies}>I Prefer To Be Lost Forever</button>
        </div>
      )}
      
      {/* Audio Toggle */}
      <button className="audio-toggle">🔇</button>
      
      {/* Navbar */}
      <nav>
        {shuffledNav.map((idx) => (
          <a key={idx} href="#" className="nav-item">{navItems[idx]}</a>
        ))}
      </nav>
      
      {/* Robotic Claw */}
      <div className="claw-container">
        <div className="claw">🦀</div>
      </div>
      
      {/* Workflow Section */}
      <section className="workflow-section">
        <h1 className="workflow-title">🔴 OPEN CLAW AGENTIC WORKFLOW 🔴</h1>
        <div className="workflow-steps">
          {[0, 1, 2, 3, 4].map((step) => (
            <>
              <div 
                key={step} 
                className={`workflow-step ${workflowActive[step] ? 'active' : ''}`}
                id={`step${step + 1}`}
              >
                <div className="step-icon">
                  {step === 0 ? '🦀' : step === 1 ? '📥' : step === 2 ? '🤖' : step === 3 ? '👨‍🔬' : '🚀'}
                </div>
                <div className="step-title">
                  {step === 0 ? 'Open Claw Agent' : step === 1 ? 'Data Ingestion' : step === 2 ? 'Optimus CAPTCHA' : step === 3 ? 'Scientist Review' : 'Final Deployment'}
                </div>
                <div className="step-status">{workflowStatus[step]}</div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${workflowProgress[step]}%` }}></div>
                </div>
              </div>
              {step < 4 && <div className="connector">➜</div>}
            </>
          ))}
        </div>
      </section>
      
      {/* CAPTCHA Section */}
      <section className="captcha-section">
        <h2 className="captcha-title">🤖 OPTIMUS CAPTCHA NIGHTMARE 🤖</h2>
        <div className="optimus-container">
          <div className="optimus">🤖</div>
          <div className="optimus-status">{optimusStatus}</div>
        </div>
        <div className="confidence-score">Confidence: <span>{confidence.toFixed(1)}</span>%</div>
        <div className="captcha-instructions">
          ⚠️ SELECT ALL SQUARES CONTAINING SAND DUNES IN THE OCEAN ⚠️
        </div>
        <div className="captcha-grid">
          {captchaGrid.map((emoji, index) => (
            <div 
              key={index} 
              className={`captcha-tile ${selectedTiles.includes(index) ? 'selected' : ''}`}
              onClick={() => handleCaptchaClick(index)}
            >
              {emoji}
            </div>
          ))}
        </div>
      </section>
      
      {/* Scientists Section */}
      <section className="scientists-section">
        <h2 className="scientists-title">👨‍🔬 ANCIENT SCIENTISTS ROASTING OPTIMUS 👨‍🔬</h2>
        <div className="scientists-container">
          <div className="scientist-card" style={{ animationDelay: '0s' }}>
            <div className="speech-bubble" style={{ top: '-80px', left: '50%', transform: 'translateX(-50%)' }}>
              "Newton agrees with Tesla!"
            </div>
            <div className="scientist-icon">🍎</div>
            <div className="scientist-name">Isaac Newton</div>
            <div className="scientist-roast">"An apple could solve this faster. Your neural weights defy every law of motion AND intelligence."</div>
            <div className="burn-meter">
              <div className="burn-label">🔥 BURN SEVERITY 🔥</div>
              <div className="burn-bar" style={{ width: '100%' }}></div>
            </div>
          </div>
          <div className="scientist-card" style={{ animationDelay: '0.5s' }}>
            <div className="speech-bubble" style={{ top: '-80px', left: '50%', transform: 'translateX(-50%)' }}>
              "Your logic circuits are direct current — flat and useless!"
            </div>
            <div className="scientist-icon">⚡</div>
            <div className="scientist-name">Nikola Tesla</div>
            <div className="scientist-roast">"I invented alternating current, yet your logic circuits can't alternate between right and wrong. You are direct current — flat and useless."</div>
            <div className="burn-meter">
              <div className="burn-label">🔥 BURN SEVERITY 🔥</div>
              <div className="burn-bar" style={{ width: '100%' }}></div>
            </div>
          </div>
          <div className="scientist-card" style={{ animationDelay: '1s' }}>
            <div className="speech-bubble" style={{ top: '-80px', left: '50%', transform: 'translateX(-50%)' }}>
              "Natural selection would have eliminated you!"
            </div>
            <div className="scientist-icon">🦕</div>
            <div className="scientist-name">Charles Darwin</div>
            <div className="scientist-roast">"Natural selection would have eliminated you in the first epoch. You are an evolutionary dead end."</div>
            <div className="burn-meter">
              <div className="burn-label">🔥 BURN SEVERITY 🔥</div>
              <div className="burn-bar" style={{ width: '100%' }}></div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Gobi Desert Ship Section */}
      <section className="gobi-section">
        <h2 className="gobi-title">🏴‍☠️ SHIP NAVIGATING THE GOBI DESERT 🏴‍☠️</h2>
        <div className="ship-container">
          <div className="broken-compass">🧭</div>
          <div className="gps-popup">📍 RECALCULATING... ERROR: NO WATER FOUND</div>
          <div className="gps-popup">↩️ Turn left at the third camel</div>
          <div className="gps-popup">✅ You have arrived at your destination (you have not)</div>
          <div className="ship">🏴‍☠️</div>
          <div className="dust-wake">💨</div>
          <div className="dust-wake" style={{ left: '25%', animationDelay: '0.5s' }}>💨</div>
          <div className="sand-waves"></div>
          <div className="tumbleweed">🌵</div>
          <div className="tumbleweed">🌿</div>
          <div className="tumbleweed">🌵</div>
          <div className="sandstorm"></div>
        </div>
      </section>
      
      {/* Notifications */}
      <div className="notifications-container">
        {notifs.map((notif) => (
          <div 
            key={notif.id} 
            className={`notification ${notif.color} ${notif.spinning ? 'spinning' : ''} ${notif.upsideDown ? 'upside-down' : ''}`}
            onClick={() => {
              const newNotif1 = {
                id: Date.now() + 1,
                icon: '🟡',
                app: 'SYSTEM',
                text: 'You clicked! Here are 2 more!',
                color: 'yellow'
              }
              const newNotif2 = {
                id: Date.now() + 2,
                icon: '🔴',
                app: 'ERROR',
                text: 'Still lost. Try harder.',
                color: 'red'
              }
              setNotifs(prev => [...prev, newNotif1, newNotif2])
            }}
          >
            <div className="notification-content">
              <span className="notification-icon">{notif.icon}</span>
              <span className="notification-text"><strong>{notif.app}</strong><br />{notif.text}</span>
            </div>
          </div>
        ))}
      </div>
      
      {/* Grand Finale */}
      <section className="finale-section" id="footer">
        <h1 className="congrats-title">🎉 CONGRATULATIONS! 🎉</h1>
        <div className="spacex-badge">🌙🚀</div>
        <p className="finale-message">
          You have survived the Worst Website Ever. As a reward, you've been selected for SpaceX Lunar Mission 2026!
        </p>
        <div className="fake-linkedin">
          <div className="linkedin-header">
            <div className="linkedin-avatar">🚢</div>
            <div>
              <div className="linkedin-name">You, The Brave Gobi Sailor</div>
              <div className="linkedin-headline">Professional Desert Navigator | CAPTCHA Expert | SpaceX Candidate</div>
            </div>
          </div>
          <div className="linkedin-post">
            Thrilled to announce I'll be traveling to the Moon with SpaceX! After navigating a ship through the Gobi Desert, surviving 847 failed CAPTCHAs, and being roasted by Isaac Newton himself — I'm ready for anything.
          </div>
          <div className="linkedin-hashtags">
            #MoonMission #OpenToWork #GobiSailor #Blessed #SpaceX #WorstWebsiteSurvivor
          </div>
        </div>
        <div className="countup-timer">
          T-MINUS: {Math.floor(countdown / 60)}:{(countdown % 60).toString().padStart(2, '0')}
        </div>
        <button className="share-button" onClick={shareToLinkedIn}>📤 Share to LinkedIn</button>
        {showRocket && <div className="launch-rocket">🚀</div>}
      </section>
      
      {/* Dark Mode Toggle */}
      <button className="dark-mode-toggle" onClick={toggleBrightMode}>
        {isBrightMode ? '🌙 Light Mode' : '🌞 Dark Mode'}
      </button>
      
      {/* Visitor Counter */}
      <div className="visitor-counter">
        👁️ Visitors: #00000001
      </div>
      
      {/* Clippy */}
      <div className="clippy" onClick={showClippyHelp}>📎</div>
      {showClippyBubble && (
        <div className="clippy-bubble">
          It looks like you're lost in a desert. Would you like help?<br /><br />
          <button className="clippy-yes" onClick={clippyYes}>Yes</button>
          <button onClick={hideClippy}>No</button>
        </div>
      )}
      
      {/* AI Loading Spinner */}
      {showAiSpinner && (
        <div className="ai-spinner">
          <div className="spinner-scientists">
            <span>🍎</span>
            <span>⚡</span>
            <span>🦕</span>
          </div>
          <p style={{ color: '#fff', marginTop: '20px' }}>Scientists are arguing...</p>
        </div>
      )}
      
      {/* Are You Sure */}
      {showAreYouSure && (
        <div className="are-you-sure">
          <p>Are you sure you want to stay on this page?</p>
          <button className="btn-yes" onClick={stayOnPage}>Yes, I'm crazy</button>
          <button className="btn-no" onClick={leavePage}>No, let me go</button>
        </div>
      )}
    </main>
  )
}
