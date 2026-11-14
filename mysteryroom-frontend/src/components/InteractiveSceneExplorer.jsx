import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  CheckCircle2,
  Sparkles,
  X,
  FileSearch,
  Eye,
  KeyRound,
  Lock,
  ArrowRight,
  ZoomIn,
  Info,
  ShieldCheck,
  Volume2,
  VolumeX,
  Compass
} from 'lucide-react';
import { sfx } from '../utils/soundEffects';

export const InteractiveSceneExplorer = ({
  location,
  isOpen,
  onClose,
  onInvestigate,
  discoveredEvidence = [],
  solvedPuzzles = []
}) => {
  const [inspectedHotspot, setInspectedHotspot] = useState(null);
  const [inspecting, setInspecting] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  if (!isOpen || !location) return null;

  const locName = location.name.toLowerCase();

  // Helper to check if a specific evidence title has been discovered
  const isEvidenceFound = (evidenceTitle) => {
    if (!evidenceTitle) return false;
    return discoveredEvidence.some(e =>
      e.title.toLowerCase().includes(evidenceTitle.toLowerCase()) ||
      evidenceTitle.toLowerCase().includes(e.title.toLowerCase())
    );
  };

  // Helper to check if a puzzle is solved
  const isPuzzleSolved = (puzzleTitleKeyword) => {
    return solvedPuzzles.some(p =>
      p.title.toLowerCase().includes(puzzleTitleKeyword.toLowerCase())
    );
  };

  // Define rich interactive hotspots for each location
  let hotspots = [];
  let roomTheme = {
    accent: 'var(--cyan)',
    glow: 'rgba(34, 211, 238, 0.4)',
    bgGradient: 'linear-gradient(135deg, #090b1e 0%, #111438 50%, #0d1a33 100%)',
    badge: 'HIGH-SECURITY LAB ENVIRONMENT'
  };

  if (locName.includes('lab')) {
    roomTheme = {
      accent: 'var(--cyan)',
      glow: 'rgba(34, 211, 238, 0.4)',
      bgGradient: 'linear-gradient(135deg, #07091f 0%, #0f1738 50%, #082132 100%)',
      badge: 'FORENSIC INVESTIGATION • COMPUTER LAB 3'
    };
    hotspots = [
      {
        id: 'door_reader',
        title: 'RFID Keycard Reader',
        category: 'KEY EVIDENCE',
        x: '16%',
        y: '42%',
        icon: '💳',
        evidenceTitle: 'Lab 3 Electronic Access Log',
        isKey: true,
        type: 'evidence',
        shortClue: 'Electronic card reader on the entrance door.',
        description: 'You extract the forensic memory chip from the door terminal. The access logs show: RFID Card #4092 belonging to Lab Assistant Hamza Raza was swiped at 21:47 PM!',
        deduction: 'Hamza claimed he went straight home at 6:00 PM. This electronic timestamp definitively disproves his alibi!'
      },
      {
        id: 'whiteboard',
        title: 'Sprint Planning Whiteboard',
        category: 'CIPHER CLUE',
        x: '50%',
        y: '28%',
        icon: '📋',
        evidenceTitle: 'Computer Lab 3 Whiteboard',
        isKey: false,
        type: 'evidence',
        shortClue: 'Whiteboard with sprint notes and handwritten markers.',
        description: 'Under UV light, the whiteboard reveals: "SmartAttend Demo Day: 24/09". In the bottom corner, Hamza drew a sketch of his pet: "falcon"!',
        deduction: 'Contains the critical clues needed to crack the drawer PIN (Demo Day: 2409) and the workstation mailbox password (falcon2024).'
      },
      {
        id: 'hamza_drawer',
        title: 'Hamza\'s Workstation Drawer',
        category: 'CIPHER LOCKED',
        x: '82%',
        y: '68%',
        icon: isPuzzleSolved('PIN') || isPuzzleSolved('Drawer') ? '🔓' : '🔐',
        evidenceTitle: 'Encrypted Meeting Note',
        isKey: true,
        type: 'puzzle_item',
        isLocked: !isPuzzleSolved('PIN') && !isPuzzleSolved('Drawer'),
        puzzleHint: 'Protected by 4-digit PIN! (Hint: SmartAttend Demo Day on the whiteboard)',
        shortClue: 'A locked metal drawer with an electronic 4-digit keypad.',
        description: isPuzzleSolved('PIN') || isPuzzleSolved('Drawer')
          ? 'Drawer UNLOCKED! Inside lies a handwritten secret note: "Meet R. from TechNova at the Campus Café patio, Friday 22:00 PM. Bring the encrypted SmartAttend drive."'
          : 'The electronic keypad displays "ENTER 4-DIGIT PIN". Inspect the whiteboard clue or visit the Ciphers & Decryption tab to crack this lock!',
        deduction: 'Direct proof connecting Hamza to a clandestine corporate handover with TechNova Solutions.'
      },
      {
        id: 'server_terminal',
        title: 'Workstation Email Terminal',
        category: 'CIPHER LOCKED',
        x: '70%',
        y: '45%',
        icon: isPuzzleSolved('Mailbox') || isPuzzleSolved('Password') ? '📬' : '🔒',
        evidenceTitle: 'Confidential TechNova Acquisition Email',
        isKey: true,
        type: 'puzzle_item',
        isLocked: !isPuzzleSolved('Mailbox') && !isPuzzleSolved('Password'),
        puzzleHint: 'Requires mailbox password! (Hint: Hamza\'s pet name + 2024)',
        shortClue: 'Encrypted terminal inbox with pending incoming messages.',
        description: isPuzzleSolved('Mailbox') || isPuzzleSolved('Password')
          ? 'Mailbox DECRYPTED! An email from recruiting@technova-corp.com promises Hamza a $15,000 corporate bounty upon physical delivery of Ayesha\'s prototype drive!'
          : 'Terminal displays: "AUTHENTICATION REQUIRED: [pet name] + [current year]". Solve this cipher in the Ciphers & Decryption tab!',
        deduction: 'Irrefutable proof of Hamza\'s motive: selling the prototype for money ($15,000 corporate bounty).'
      },
      {
        id: 'ayesha_dock',
        title: 'Ayesha\'s Prototype Laptop Dock',
        category: 'CRIME SCENE OBJECT',
        x: '38%',
        y: '62%',
        icon: '💻',
        type: 'flavor',
        shortClue: 'The development station where the USB drive was stolen.',
        description: 'The USB 3.2 port on Ayesha\'s workstation is empty. Cable ties have been freshly clipped with wire cutters. Dust marks show the encrypted USB flash drive was removed around 21:50 PM.',
        deduction: 'The theft occurred shortly after the 21:47 PM RFID door entry.'
      },
      {
        id: 'falcon_mug',
        title: 'Hamza\'s Falcon Coffee Mug',
        category: 'DETECTIVE CURIOSITY',
        x: '76%',
        y: '78%',
        icon: '☕',
        type: 'flavor',
        shortClue: 'Ceramic coffee mug sitting on Hamza\'s desk.',
        description: 'A blue ceramic mug with a cute cartoon falcon wearing aviator sunglasses. Inscribed at the base: "Hamza\'s favorite buddy: Falcon". High caffeine residue inside!',
        deduction: 'Corroborates the pet name clue found on the sprint whiteboard.'
      }
    ];
  } else if (locName.includes('café') || locName.includes('cafe')) {
    roomTheme = {
      accent: 'var(--amber)',
      glow: 'rgba(251, 191, 36, 0.4)',
      bgGradient: 'linear-gradient(135deg, #1f1008 0%, #2e1a0a 50%, #140d1f 100%)',
      badge: 'FORENSIC INVESTIGATION • CAMPUS CAFÉ'
    };
    hotspots = [
      {
        id: 'pos_register',
        title: 'Point of Sale Cash Register',
        category: 'KEY EVIDENCE',
        x: '34%',
        y: '48%',
        icon: '🧾',
        evidenceTitle: 'Campus Café Register Receipt',
        isKey: true,
        type: 'evidence',
        shortClue: 'Digital register behind the barista counter.',
        description: 'You extract the transaction logs for Friday evening. At 22:10 PM, Visa debit card ending in 8842 (Hamza Raza) paid $14.50 for two premium caramel coffees!',
        deduction: 'Hamza purchased two drinks at 10:10 PM when he claimed he was asleep in bed at home. He was meeting his buyer!'
      },
      {
        id: 'patio_table',
        title: 'Secluded Rear Patio Booth',
        category: 'FORENSIC CLUE',
        x: '78%',
        y: '64%',
        icon: '☕',
        type: 'flavor',
        shortClue: 'A dimly lit corner booth shielded by ornamental bamboo plants.',
        description: 'Two empty porcelain cups with remnants of caramel macchiato. Napkin printouts match the 22:10 PM timestamp from the cash register.',
        deduction: 'The exact meeting spot where Hamza handed over the prototype to the TechNova operative.'
      },
      {
        id: 'sana_study_table',
        title: 'Sana\'s Study Table',
        category: 'ALIBI CORROBORATION',
        x: '18%',
        y: '68%',
        icon: '📚',
        type: 'flavor',
        shortClue: 'Study table near the front entrance window.',
        description: 'Study notes on Machine Learning algorithms with Sana Tariq\'s signature. The café barista confirms Sana left around 21:45 PM to walk back to the student dorms.',
        deduction: 'Corroborates Sana Tariq\'s statement that she was studying here until 9:45 PM.'
      },
      {
        id: 'bulletin_board',
        title: 'Campus Notice Board',
        category: 'CAMPUS LIFE',
        x: '86%',
        y: '32%',
        icon: '📌',
        type: 'flavor',
        shortClue: 'Cork board covered in campus flyers.',
        description: 'Flyers for the upcoming "Annual University Demo Day on 24/09", a notice for Computer Lab Assistant shifts, and a missing campus cat flyer.',
        deduction: 'Confirms the Demo Day date matches the whiteboard in Lab 3.'
      },
      {
        id: 'espresso_machine',
        title: 'Italian Espresso Machine',
        category: 'DETECTIVE CURIOSITY',
        x: '48%',
        y: '42%',
        icon: '☕',
        type: 'flavor',
        shortClue: 'Shiny copper and chrome commercial coffee maker.',
        description: 'Gleaming espresso machine with a sticker: "Top Campus Barista 2024". The smell of roasted Arabica beans fills the air.',
        deduction: 'No digital evidence on the steam wand, but great coffee aroma!'
      }
    ];
  } else if (locName.includes('parking')) {
    roomTheme = {
      accent: 'var(--primary-light)',
      glow: 'rgba(124, 92, 255, 0.4)',
      bgGradient: 'linear-gradient(135deg, #090918 0%, #151133 50%, #0d1a29 100%)',
      badge: 'FORENSIC INVESTIGATION • CAMPUS PARKING LOT'
    };
    hotspots = [
      {
        id: 'cctv_cam',
        title: 'Surveillance Camera #4 (High Pole)',
        category: 'KEY EVIDENCE',
        x: '75%',
        y: '22%',
        icon: '📹',
        evidenceTitle: 'Parking Area CCTV Footage Report',
        isKey: true,
        type: 'evidence',
        shortClue: 'Infrared night-vision camera facing the north exit gate.',
        description: 'High-definition digital recording from Friday at 21:58 PM: Hamza Raza\'s silver sedan accelerates past the exit gate. A black tech backpack is clearly visible on the front seat!',
        deduction: 'Shows Hamza speeding away from the lab just 11 minutes after entering it at 21:47 PM.'
      },
      {
        id: 'tire_tracks',
        title: 'Wet Asphalt Tire Skid Marks',
        category: 'FORENSIC CLUE',
        x: '32%',
        y: '78%',
        icon: '🚗',
        type: 'flavor',
        shortClue: 'Fresh tire acceleration marks near the exit ramp.',
        description: 'Forensic plaster casts match the tread patterns of a silver sedan. Rubber compound measurements indicate heavy acceleration leaving the lab parking bay at 21:58 PM.',
        deduction: 'Confirms a vehicle departed in great haste immediately following the theft.'
      },
      {
        id: 'barrier_gate',
        title: 'Automated Boom Barrier',
        category: 'ACCESS LOG',
        x: '54%',
        y: '58%',
        icon: '🚧',
        type: 'flavor',
        shortClue: 'Security barrier with electronic transponder sensor.',
        description: 'Transponder RFID antenna logs recorded car pass-through at 21:58:14 PM. Matches the exact second seen in CCTV Camera #4.',
        deduction: 'Corroborates the CCTV footage timestamp perfectly.'
      },
      {
        id: 'guard_booth',
        title: 'Campus Security Guard Post',
        category: 'CAMPUS PATROL',
        x: '15%',
        y: '48%',
        icon: '👮',
        type: 'flavor',
        shortClue: 'Security booth at the parking gate entrance.',
        description: 'The security logbook shows Officer Tariq was on walking perimeter patrol around the engineering quad between 21:30 and 22:15 PM, leaving the gate automated.',
        deduction: 'Explains why no security officer stopped Hamza when he drove away.'
      }
    ];
  } else {
    // Faculty Office
    roomTheme = {
      accent: 'var(--purple)',
      glow: 'rgba(168, 85, 247, 0.4)',
      bgGradient: 'linear-gradient(135deg, #130a21 0%, #200f38 50%, #0d122b 100%)',
      badge: 'FORENSIC INVESTIGATION • FACULTY OFFICE'
    };
    hotspots = [
      {
        id: 'desk_inbox',
        title: 'Dr. Shah\'s Executive Desk Inbox',
        category: 'ALIBI EVIDENCE',
        x: '36%',
        y: '56%',
        icon: '📜',
        evidenceTitle: 'Faculty Banquet Program & Receipt',
        isKey: false,
        type: 'evidence',
        shortClue: 'Official correspondence and event documentation on the desk.',
        description: 'Dean\'s Annual Faculty Banquet program and official catering receipt: Dr. Kamran Shah was seated at the head table continuously from 18:30 PM until 22:30 PM.',
        deduction: 'Provides an ironclad, verified alibi for Dr. Shah with over fifty university witnesses.'
      },
      {
        id: 'filing_cabinet',
        title: 'Department Arbitration Cabinet',
        category: 'RED HERRING EVIDENCE',
        x: '72%',
        y: '44%',
        icon: '📁',
        evidenceTitle: 'Printed Chat History',
        isKey: false,
        type: 'evidence',
        shortClue: 'Student dispute files and committee records.',
        description: 'Printed discord message from Sana Tariq: "You will regret taking credit for our neural net module!". Official mediation notes confirm this grading dispute was peacefully resolved two weeks ago.',
        deduction: 'A red herring! Sana had academic grievances, but she did not steal the prototype USB drive.'
      },
      {
        id: 'cambridge_degrees',
        title: 'Dr. Shah\'s Academic Degrees',
        category: 'PROFESSOR CREDENTIALS',
        x: '52%',
        y: '22%',
        icon: '🎓',
        type: 'flavor',
        shortClue: 'Framed doctoral diplomas and engineering awards.',
        description: 'Ph.D. in Computer Science with distinction from Cambridge. Multiple national technology patents and excellence in teaching awards.',
        deduction: 'Dr. Shah is a distinguished researcher whose reputation relies on the success of Ayesha\'s prototype.'
      },
      {
        id: 'vintage_bookshelf',
        title: 'Library of Computer Science',
        category: 'DETECTIVE CURIOSITY',
        x: '86%',
        y: '35%',
        icon: '📚',
        type: 'flavor',
        shortClue: 'Floor-to-ceiling mahogany bookshelf packed with journals.',
        description: 'Classic volumes on Cryptography, Algorithm Design, and a framed 1982 floppy disk. No hidden drives or contraband found behind the books.',
        deduction: 'Clean. Nothing suspicious hidden here.'
      }
    ];
  }

  // Count discovered key evidence in this room
  const roomEvidenceHotspots = hotspots.filter(h => h.type === 'evidence' || (h.type === 'puzzle_item' && !h.isLocked));
  const discoveredCountInRoom = roomEvidenceHotspots.filter(h => isEvidenceFound(h.evidenceTitle)).length;

  const handleHotspotClick = async (hs) => {
    if (soundEnabled) sfx.playScan();
    setInspecting(true);

    // If it's a real evidence item, trigger backend investigation to register it
    if (hs.type === 'evidence') {
      try {
        await onInvestigate(location.id);
      } catch (e) {
        // Ignored if already discovered
      }
    }

    if (soundEnabled) {
      if (hs.isLocked) {
        sfx.playError();
      } else {
        sfx.playEvidenceFound();
      }
    }

    setInspectedHotspot(hs);
    setInspecting(false);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 120,
      backgroundColor: 'rgba(4, 3, 14, 0.94)',
      backdropFilter: 'blur(16px)',
      display: 'flex',
      flexDirection: 'column',
      padding: '1.25rem',
      overflow: 'hidden'
    }}>
      {/* Top Detective HUD */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '0.85rem',
        padding: '0.65rem 1rem',
        borderRadius: 'var(--radius-md)',
        backgroundColor: 'rgba(15, 12, 41, 0.8)',
        border: '1px solid var(--glass-border)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            backgroundColor: 'rgba(34, 211, 238, 0.15)',
            border: `1px solid ${roomTheme.accent}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: roomTheme.accent
          }}>
            <Eye size={20} />
          </div>
          <div>
            <div style={{
              fontSize: '0.72rem',
              color: roomTheme.accent,
              fontFamily: 'var(--font-tech)',
              letterSpacing: '0.08em',
              fontWeight: 700
            }}>
              {roomTheme.badge}
            </div>
            <h2 style={{ fontSize: '1.25rem', color: '#FFFFFF', margin: 0 }}>
              {location.name}
            </h2>
          </div>
        </div>

        {/* Center Progress Banner */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          backgroundColor: 'rgba(255, 255, 255, 0.04)',
          padding: '0.35rem 1rem',
          borderRadius: '9999px',
          border: '1px solid var(--glass-border)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', color: 'var(--text-light)' }}>
            <Sparkles size={15} color="var(--amber)" />
            <span>Click any glowing object to inspect clues!</span>
          </div>

          <div style={{
            fontSize: '0.78rem',
            fontFamily: 'var(--font-tech)',
            color: 'var(--emerald)',
            backgroundColor: 'rgba(52, 211, 153, 0.12)',
            padding: '0.2rem 0.6rem',
            borderRadius: '9999px',
            border: '1px solid rgba(52, 211, 153, 0.3)'
          }}>
            Clues Logged: {discoveredCountInRoom}
          </div>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="btn btn-secondary btn-sm"
            style={{ padding: '0.45rem', borderRadius: '50%' }}
            title={soundEnabled ? 'Mute SFX' : 'Enable SFX'}
          >
            {soundEnabled ? <Volume2 size={18} color="var(--cyan)" /> : <VolumeX size={18} color="var(--text-muted)" />}
          </button>

          <button
            onClick={onClose}
            className="btn btn-secondary btn-sm"
            style={{
              padding: '0.45rem 0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.85rem'
            }}
          >
            <X size={18} />
            Exit Crime Scene
          </button>
        </div>
      </div>

      {/* Main Interactive Room Canvas */}
      <div
        style={{
          flexGrow: 1,
          position: 'relative',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          border: `2px solid ${roomTheme.accent}`,
          boxShadow: `0 0 40px rgba(0, 0, 0, 0.8), 0 0 25px ${roomTheme.glow}`,
          background: roomTheme.bgGradient,
          cursor: 'crosshair',
          minHeight: '420px'
        }}
      >
        {/* SVG Atmospheric Room Art */}
        <svg
          viewBox="0 0 1000 600"
          preserveAspectRatio="xMidYMid slice"
          style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
        >
          {/* Cyberpunk Grid Floor */}
          <pattern id="gridFloor" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(124, 92, 255, 0.12)" strokeWidth="1" />
          </pattern>
          <polygon points="0,600 200,420 800,420 1000,600" fill="url(#gridFloor)" />

          {/* Perspective walls */}
          <polygon points="0,0 200,90 200,420 0,600" fill="rgba(10, 8, 28, 0.7)" stroke="rgba(34, 211, 238, 0.15)" />
          <polygon points="1000,0 800,90 800,420 1000,600" fill="rgba(10, 8, 28, 0.7)" stroke="rgba(34, 211, 238, 0.15)" />
          <polygon points="200,90 800,90 800,420 200,420" fill="rgba(16, 13, 42, 0.45)" stroke="rgba(124, 92, 255, 0.2)" />

          {/* Room Ambient Lighting Cones */}
          <radialGradient id="lampGlow" cx="50%" cy="30%" r="50%">
            <stop offset="0%" stopColor={roomTheme.glow} stopOpacity="0.4" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
          <ellipse cx="500" cy="220" rx="420" ry="240" fill="url(#lampGlow)" />

          {/* ROOM 1: COMPUTER LAB 3 */}
          {locName.includes('lab') && (
            <g>
              {/* Server Racks with Blinking LEDs */}
              <rect x="40" y="140" width="120" height="300" rx="8" fill="#0f172a" stroke="#22D3EE" strokeWidth="2" />
              <line x1="50" y1="185" x2="150" y2="185" stroke="#334155" strokeWidth="2" />
              <line x1="50" y1="240" x2="150" y2="240" stroke="#334155" strokeWidth="2" />
              <line x1="50" y1="295" x2="150" y2="295" stroke="#334155" strokeWidth="2" />
              <line x1="50" y1="350" x2="150" y2="350" stroke="#334155" strokeWidth="2" />
              <circle cx="65" cy="165" r="4" fill="#34D399" />
              <circle cx="80" cy="165" r="4" fill="#22D3EE" />
              <circle cx="95" cy="165" r="4" fill="#FBBF24" />
              <circle cx="110" cy="165" r="4" fill="#FF5CA8" />
              <circle cx="65" cy="215" r="3" fill="#34D399" />
              <circle cx="80" cy="215" r="3" fill="#34D399" />
              <circle cx="65" cy="270" r="3" fill="#22D3EE" />

              {/* Entrance Door with RFID Keycard Pad */}
              <rect x="130" y="210" width="60" height="200" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
              <rect x="175" y="270" width="16" height="28" rx="3" fill="#030712" stroke="#22D3EE" strokeWidth="1.5" />
              <circle cx="183" cy="284" r="3" fill="#22D3EE" />

              {/* Whiteboard with marker text */}
              <rect x="340" y="110" width="320" height="180" rx="8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="4" />
              <rect x="350" y="120" width="300" height="160" fill="#ffffff" />
              <text x="365" y="150" fill="#dc2626" fontFamily="sans-serif" fontSize="18" fontWeight="bold">SMARTATTEND SPRINT DEMO</text>
              <text x="365" y="185" fill="#1e293b" fontFamily="sans-serif" fontSize="16" fontWeight="bold">DEMO DAY: 24/09</text>
              <text x="365" y="215" fill="#0284c7" fontFamily="sans-serif" fontSize="14">Security: [pet name] + [year]</text>
              <text x="365" y="245" fill="#15803d" fontFamily="monospace" fontSize="13">Hamza doodle: "falcon"</text>

              {/* Lab Desks */}
              <polygon points="660,360 940,360 900,500 590,500" fill="#1e293b" stroke="#7C5CFF" strokeWidth="2" />
              {/* Monitors on desk */}
              <rect x="690" y="280" width="110" height="75" rx="4" fill="#090d16" stroke="#22D3EE" strokeWidth="2" />
              <rect x="700" y="290" width="90" height="55" fill="#022c22" />
              <text x="710" y="315" fill="#34D399" fontFamily="monospace" fontSize="9">&gt; SMARTATTEND</text>
              <text x="710" y="330" fill="#f43f5e" fontFamily="monospace" fontSize="8">&gt; USB DISCONNECTED</text>

              {/* Terminal 2 */}
              <rect x="820" y="290" width="90" height="65" rx="4" fill="#090d16" stroke="#a855f7" strokeWidth="2" />
              <rect x="828" y="298" width="74" height="48" fill="#180b29" />
              <text x="834" y="325" fill="#c084fc" fontFamily="monospace" fontSize="9">&gt; INBOX (1)</text>

              {/* Desk Keypad Drawer */}
              <rect x="790" y="420" width="90" height="50" rx="3" fill="#0f172a" stroke="#FBBF24" strokeWidth="1.5" />
              <circle cx="835" cy="445" r="8" fill="#020617" stroke="#FBBF24" strokeWidth="1" />

              {/* Ayesha's Workstation on left side */}
              <polygon points="280,380 500,380 470,490 220,490" fill="#1e293b" stroke="#22D3EE" strokeWidth="2" />
              <rect x="330" y="320" width="95" height="60" rx="4" fill="#090d16" stroke="#38bdf8" strokeWidth="1.5" />
              <rect x="340" y="330" width="75" height="40" fill="#082f49" />
              <text x="346" y="352" fill="#38bdf8" fontFamily="monospace" fontSize="8">&gt; SMARTATTEND</text>
              <text x="346" y="364" fill="#f43f5e" fontFamily="monospace" fontSize="7">[EMPTY USB DOCK]</text>
            </g>
          )}

          {/* ROOM 2: CAMPUS CAFÉ */}
          {(locName.includes('café') || locName.includes('cafe')) && (
            <g>
              {/* Cozy Coffee Counter */}
              <polygon points="200,320 620,320 580,480 150,480" fill="#3e1a06" stroke="#FBBF24" strokeWidth="3" />
              {/* Neon sign */}
              <text x="340" y="130" fill="#FBBF24" fontFamily="sans-serif" fontSize="32" fontWeight="bold" filter="drop-shadow(0 0 12px #FBBF24)">
                CAMPUS CAFÉ
              </text>
              <text x="390" y="160" fill="#FDE68A" fontFamily="sans-serif" fontSize="14" letterSpacing="0.1em">
                ARTISAN ESPRESSO &amp; BAKERY
              </text>

              {/* Espresso Machine */}
              <rect x="420" y="240" width="110" height="80" rx="6" fill="#18181b" stroke="#e4e4e7" strokeWidth="2" />
              <rect x="435" y="255" width="80" height="20" fill="#3f3f46" />
              <circle cx="450" cy="265" r="4" fill="#22c55e" />
              <circle cx="475" cy="265" r="4" fill="#eab308" />
              <circle cx="500" cy="265" r="4" fill="#ef4444" />
              {/* Steam pipes */}
              <line x1="455" y1="285" x2="455" y2="305" stroke="#a1a1aa" strokeWidth="3" />
              <line x1="495" y1="285" x2="495" y2="305" stroke="#a1a1aa" strokeWidth="3" />

              {/* POS Cash Register */}
              <rect x="290" y="240" width="90" height="75" rx="4" fill="#09090b" stroke="#FBBF24" strokeWidth="2" />
              <rect x="300" y="250" width="70" height="35" fill="#1c1917" />
              <text x="308" y="272" fill="#FBBF24" fontFamily="monospace" fontSize="11">POS: $14.50</text>
              <text x="308" y="282" fill="#a8a29e" fontFamily="monospace" fontSize="8">VISA: **8842</text>

              {/* Rear Patio Booth */}
              <ellipse cx="780" cy="410" rx="95" ry="45" fill="#78350f" stroke="#d97706" strokeWidth="2" />
              <circle cx="750" cy="395" r="12" fill="#f8fafc" stroke="#94a3b8" />
              <circle cx="810" cy="405" r="12" fill="#f8fafc" stroke="#94a3b8" />
              <rect x="765" y="420" width="25" height="14" fill="#fef08a" />

              {/* Bulletin Board on right wall */}
              <rect x="830" y="130" width="130" height="150" rx="4" fill="#a16207" stroke="#ca8a04" strokeWidth="3" />
              <rect x="840" y="140" width="50" height="40" fill="#fef08a" />
              <text x="845" y="155" fill="#1c1917" fontSize="8" fontWeight="bold">DEMO DAY</text>
              <text x="845" y="168" fill="#dc2626" fontSize="9">24/09</text>
              <rect x="900" y="140" width="50" height="50" fill="#bae6fd" />
              <text x="905" y="160" fill="#0369a1" fontSize="8">HACKATHON</text>

              {/* Sana Study Table on Left */}
              <ellipse cx="180" cy="420" rx="75" ry="35" fill="#581c87" stroke="#a855f7" strokeWidth="2" />
              <rect x="160" y="405" width="35" height="25" fill="#e2e8f0" stroke="#64748b" />
            </g>
          )}

          {/* ROOM 3: PARKING AREA */}
          {locName.includes('parking') && (
            <g>
              {/* Dark Night Sky & Distant Campus Buildings */}
              <rect x="200" y="90" width="600" height="250" fill="#0a0a1a" />
              <polygon points="250,140 280,110 310,140" fill="#1e1e38" />
              <rect x="260" y="140" width="40" height="140" fill="#14142b" />
              <polygon points="400,120 440,90 480,120" fill="#1e1e38" />
              <rect x="410" y="120" width="60" height="160" fill="#14142b" />

              {/* Glowing Exit Boom Barrier */}
              <rect x="180" y="320" width="35" height="160" fill="#334155" />
              <rect x="215" y="340" width="400" height="14" fill="#ef4444" stroke="#f8fafc" strokeDasharray="30,30" strokeWidth="2" />

              {/* Security Guard Booth */}
              <rect x="100" y="260" width="90" height="170" rx="4" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
              <rect x="110" y="280" width="70" height="60" fill="#0f172a" />
              <circle cx="145" cy="310" r="14" fill="#38bdf8" opacity="0.3" />

              {/* CCTV Camera on Tall Mast */}
              <line x1="750" y1="120" x2="750" y2="440" stroke="#475569" strokeWidth="6" />
              <polygon points="710,140 760,120 760,160" fill="#1e293b" stroke="#22D3EE" strokeWidth="2" />
              <circle cx="715" cy="140" r="5" fill="#ef4444" />
              {/* Laser Line targeting exit */}
              <line x1="710" y1="140" x2="350" y2="470" stroke="rgba(239, 68, 68, 0.35)" strokeDasharray="6,6" strokeWidth="2" />

              {/* Hamza's Silver Sedan Speeding Away */}
              <path d="M 390,440 Q 480,360 620,360 L 730,385 L 770,455 L 360,455 Z" fill="#334155" stroke="#cbd5e1" strokeWidth="2" />
              <circle cx="430" cy="460" r="24" fill="#020617" stroke="#94a3b8" strokeWidth="4" />
              <circle cx="690" cy="460" r="24" fill="#020617" stroke="#94a3b8" strokeWidth="4" />
              {/* Headlights */}
              <polygon points="360,440 240,430 240,470 360,455" fill="rgba(251, 191, 36, 0.25)" />
              {/* Backpack in front seat */}
              <rect x="620" y="380" width="30" height="35" rx="5" fill="#020617" stroke="#22D3EE" strokeWidth="1" />

              {/* Wet Tire Skid Marks */}
              <ellipse cx="360" cy="485" rx="90" ry="14" fill="#0f172a" stroke="#475569" strokeWidth="2" strokeDasharray="10,5" />
            </g>
          )}

          {/* ROOM 4: FACULTY OFFICE */}
          {!locName.includes('lab') && !locName.includes('café') && !locName.includes('cafe') && !locName.includes('parking') && (
            <g>
              {/* Rich Mahogany Executive Desk */}
              <polygon points="240,340 780,340 710,500 180,500" fill="#2d1305" stroke="#a855f7" strokeWidth="3" />

              {/* Wall of Diplomas & Honors */}
              <rect x="270" y="120" width="105" height="85" rx="3" fill="#fdfbf7" stroke="#b45309" strokeWidth="3" />
              <text x="282" y="150" fill="#1c1917" fontSize="10" fontWeight="bold">CAMBRIDGE</text>
              <text x="282" y="168" fill="#431407" fontSize="9">Ph.D. Computer Sci</text>
              <text x="282" y="185" fill="#047857" fontSize="8">Dr. Kamran Shah</text>

              <rect x="420" y="110" width="130" height="95" rx="3" fill="#fdfbf7" stroke="#d97706" strokeWidth="3" />
              <text x="435" y="145" fill="#b45309" fontSize="12" fontWeight="bold">HONOR MEDAL</text>
              <text x="435" y="165" fill="#1c1917" fontSize="9">Dean's Teaching Award</text>

              <rect x="590" y="120" width="105" height="85" rx="3" fill="#fdfbf7" stroke="#7c3aed" strokeWidth="3" />
              <text x="605" y="150" fill="#6d28d9" fontSize="10" fontWeight="bold">PROJECT LAB</text>
              <text x="605" y="170" fill="#1c1917" fontSize="8">Ayesha Malik (Advisee)</text>

              {/* Desk Inbox & Banquet Program */}
              <rect x="330" y="325" width="75" height="40" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
              <text x="338" y="342" fill="#dc2626" fontSize="8" fontWeight="bold">FACULTY DINNER</text>
              <text x="338" y="354" fill="#1e293b" fontSize="7">18:30 - 22:30 PM</text>

              {/* Department Filing Cabinet on Right */}
              <rect x="700" y="240" width="90" height="150" rx="4" fill="#334155" stroke="#64748b" strokeWidth="2" />
              <line x1="710" y1="285" x2="780" y2="285" stroke="#1e293b" strokeWidth="2" />
              <line x1="710" y1="335" x2="780" y2="335" stroke="#1e293b" strokeWidth="2" />
              <rect x="735" y="260" width="20" height="10" rx="2" fill="#94a3b8" />
              <rect x="735" y="305" width="20" height="10" rx="2" fill="#94a3b8" />
              <rect x="735" y="355" width="20" height="10" rx="2" fill="#94a3b8" />

              {/* Bookshelf on Right Wall */}
              <rect x="830" y="120" width="130" height="280" rx="4" fill="#1f130b" stroke="#78350f" strokeWidth="3" />
              <line x1="840" y1="180" x2="950" y2="180" stroke="#78350f" strokeWidth="3" />
              <line x1="840" y1="240" x2="950" y2="240" stroke="#78350f" strokeWidth="3" />
              <line x1="840" y1="300" x2="950" y2="300" stroke="#78350f" strokeWidth="3" />
            </g>
          )}
        </svg>

        {/* Interactive Glowing Hotspot Markers */}
        {hotspots.map((hs) => {
          const isFound = isEvidenceFound(hs.evidenceTitle);
          const isLocked = hs.isLocked;

          return (
            <motion.div
              key={hs.id}
              onClick={() => handleHotspotClick(hs)}
              whileHover={{ scale: 1.22, y: -4 }}
              whileTap={{ scale: 0.92 }}
              style={{
                position: 'absolute',
                left: hs.x,
                top: hs.y,
                transform: 'translate(-50%, -50%)',
                zIndex: 20,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                cursor: 'pointer'
              }}
            >
              {/* Pulsing ring animation */}
              <div style={{
                position: 'relative',
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                backgroundColor: isFound
                  ? 'rgba(52, 211, 153, 0.3)'
                  : isLocked
                  ? 'rgba(239, 68, 68, 0.3)'
                  : 'rgba(251, 191, 36, 0.3)',
                border: isFound
                  ? '2px solid var(--emerald)'
                  : isLocked
                  ? '2px solid var(--rose)'
                  : '2px solid var(--amber)',
                boxShadow: isFound
                  ? '0 0 20px var(--emerald-glow)'
                  : isLocked
                  ? '0 0 20px rgba(239, 68, 68, 0.6)'
                  : '0 0 20px var(--amber-glow)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.3rem',
                backdropFilter: 'blur(4px)'
              }}>
                <span role="img" aria-label={hs.title}>
                  {hs.icon}
                </span>

                {/* Animated sonar ring */}
                {!isFound && (
                  <div style={{
                    position: 'absolute',
                    top: -6,
                    left: -6,
                    right: -6,
                    bottom: -6,
                    borderRadius: '50%',
                    border: isLocked ? '2px solid var(--rose)' : '2px solid var(--amber)',
                    animation: 'pulseGlow 1.6s infinite'
                  }} />
                )}
              </div>

              {/* Title Tag */}
              <div style={{
                marginTop: '0.45rem',
                backgroundColor: 'rgba(10, 8, 28, 0.92)',
                padding: '0.22rem 0.65rem',
                borderRadius: '9999px',
                border: isFound
                  ? '1px solid var(--emerald)'
                  : isLocked
                  ? '1px solid var(--rose)'
                  : '1px solid var(--amber)',
                fontSize: '0.72rem',
                fontFamily: 'var(--font-tech)',
                fontWeight: 700,
                color: isFound ? 'var(--emerald)' : isLocked ? 'var(--rose)' : '#FFFFFF',
                whiteSpace: 'nowrap',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.7)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem'
              }}>
                {isFound && <CheckCircle2 size={12} color="var(--emerald)" />}
                {isLocked && <Lock size={12} color="var(--rose)" />}
                {!isFound && !isLocked && <Search size={12} color="var(--amber)" />}
                {hs.title}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Forensic Clue Inspection Drawer Modal */}
      <AnimatePresence>
        {inspectedHotspot && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="glass-card"
            style={{
              marginTop: '0.85rem',
              padding: '1.25rem 1.5rem',
              backgroundColor: 'rgba(15, 12, 41, 0.98)',
              border: inspectedHotspot.isLocked
                ? '2px solid var(--rose)'
                : isEvidenceFound(inspectedHotspot.evidenceTitle)
                ? '2px solid var(--emerald)'
                : '2px solid var(--cyan)',
              boxShadow: '0 10px 40px rgba(0, 0, 0, 0.8), 0 0 25px rgba(34, 211, 238, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
              flexWrap: 'wrap'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexGrow: 1 }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                backgroundColor: inspectedHotspot.isLocked
                  ? 'rgba(239, 68, 68, 0.15)'
                  : isEvidenceFound(inspectedHotspot.evidenceTitle)
                  ? 'rgba(52, 211, 153, 0.15)'
                  : 'rgba(34, 211, 238, 0.15)',
                border: inspectedHotspot.isLocked
                  ? '1px solid var(--rose)'
                  : isEvidenceFound(inspectedHotspot.evidenceTitle)
                  ? '1px solid var(--emerald)'
                  : '1px solid var(--cyan)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.85rem',
                flexShrink: 0
              }}>
                {inspectedHotspot.icon}
              </div>

              <div style={{ maxWidth: '850px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.25rem' }}>
                  <span className="badge" style={{
                    background: inspectedHotspot.isLocked
                      ? 'var(--rose)'
                      : isEvidenceFound(inspectedHotspot.evidenceTitle)
                      ? 'var(--emerald)'
                      : 'var(--cyan)',
                    color: '#090d16',
                    fontWeight: 800
                  }}>
                    {inspectedHotspot.category}
                  </span>

                  {isEvidenceFound(inspectedHotspot.evidenceTitle) && (
                    <span style={{ fontSize: '0.78rem', color: 'var(--emerald)', fontFamily: 'var(--font-tech)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <CheckCircle2 size={13} />
                      CATALOGED IN EVIDENCE DOSSIER
                    </span>
                  )}
                </div>

                <h3 style={{ fontSize: '1.18rem', color: '#FFFFFF', marginBottom: '0.35rem' }}>
                  {inspectedHotspot.evidenceTitle || inspectedHotspot.title}
                </h3>

                <p style={{ color: 'var(--text-light)', fontSize: '0.885rem', margin: '0 0 0.4rem 0', lineHeight: 1.5 }}>
                  {inspectedHotspot.description}
                </p>

                {inspectedHotspot.deduction && (
                  <div style={{
                    fontSize: '0.82rem',
                    color: 'var(--cyan)',
                    fontFamily: 'var(--font-tech)',
                    backgroundColor: 'rgba(34, 211, 238, 0.08)',
                    padding: '0.3rem 0.65rem',
                    borderRadius: 'var(--radius-sm)',
                    borderLeft: '3px solid var(--cyan)'
                  }}>
                    💡 Forensic Deductions: {inspectedHotspot.deduction}
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={() => setInspectedHotspot(null)}
              className="btn btn-primary"
              style={{ alignSelf: 'center', whiteSpace: 'nowrap' }}
            >
              Continue Investigation
              <ArrowRight size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};