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
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 50 });
  const [visionMode, setVisionMode] = useState('flashlight'); // 'flashlight' | 'uv' | 'normal'

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    setCursorPos({ x, y });
  };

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

  if (locName.includes('vault')) {
    roomTheme = {
      accent: 'var(--cyan)',
      glow: 'rgba(34, 211, 238, 0.4)',
      bgGradient: 'linear-gradient(135deg, #050a1a 0%, #0c1833 50%, #031326 100%)',
      badge: 'FORENSIC INVESTIGATION • MAIN SERVER VAULT'
    };
    hotspots = [
      {
        id: 'vault_terminal_2',
        title: 'Vault Terminal 2 (Corrupted Console)',
        category: 'KEY EVIDENCE',
        x: '25%',
        y: '52%',
        icon: '💻',
        evidenceTitle: 'Ransomware Payload Script',
        isKey: true,
        type: 'evidence',
        shortClue: 'Corrupted mainframe console with flashing ransom warning.',
        description: 'Forensic volatile memory extraction: Terminal 2 shows the ransomware payload was initiated locally at 01:58 AM via a physical rubber ducky USB keystroke injector!',
        deduction: 'The attack was an inside physical job executed directly inside the vault, not an external network breach.'
      },
      {
        id: 'recovery_terminal',
        title: 'Recovery Console Terminal',
        category: 'CIPHER LOCKED',
        x: '75%',
        y: '48%',
        icon: isPuzzleSolved('Port') || isPuzzleSolved('Terminal') ? '🔓' : '🔐',
        evidenceTitle: 'Audit Log Deletion Script',
        isKey: true,
        type: 'puzzle_item',
        isLocked: !isPuzzleSolved('Port') && !isPuzzleSolved('Terminal'),
        puzzleHint: 'Requires 4-digit system port code! (Check sticky note in Basement Hub)',
        shortClue: 'Emergency shell console for database disaster recovery.',
        description: isPuzzleSolved('Port') || isPuzzleSolved('Terminal')
          ? 'Console DECRYPTED! Discovered script: purge_audit_records.sh targeting final exam grading audit logs before the ransomware trigger!'
          : 'Terminal displays: "EMERGENCY RECOVERY PORT LOCKED. ENTER 4-DIGIT PORT CODE". Crack this cipher in Ciphers & Decryption!',
        deduction: 'The attacker specifically planned to purge the grading audit logs. The ransomware was just a cover-up smoke screen!'
      },
      {
        id: 'fiber_san',
        title: 'Mainframe SAN Storage Blade',
        category: 'DATACENTER HARDWARE',
        x: '50%',
        y: '32%',
        icon: '🌐',
        type: 'flavor',
        shortClue: 'High-speed storage area network arrays humming loudly.',
        description: 'Multi-terabyte encrypted storage pools. Drive activity LEDs show massive write-cycles occurring between 01:58 and 02:04 AM.',
        deduction: 'Confirms the timestamp when the database files were encrypted.'
      },
      {
        id: 'biometric_scanner',
        title: 'Vault Biometric Keycard Gate',
        category: 'FORENSIC ACCESS',
        x: '88%',
        y: '65%',
        icon: '🚪',
        type: 'flavor',
        shortClue: 'Reinforced steel vault door with biometric lock.',
        description: 'Biometric fingerprint scanner went dark at 01:52 AM when the main electrical substation was switched off, allowing manual door latch opening.',
        deduction: 'Explains how the intruder entered the vault without tripping biometric alarms.'
      }
    ];
  } else if (locName.includes('breaker')) {
    roomTheme = {
      accent: 'var(--amber)',
      glow: 'rgba(251, 191, 36, 0.4)',
      bgGradient: 'linear-gradient(135deg, #1c1004 0%, #2b1807 50%, #150902 100%)',
      badge: 'FORENSIC INVESTIGATION • ELECTRICAL SUBSTATION'
    };
    hotspots = [
      {
        id: 'main_breaker_4',
        title: 'Main Breaker Switch #4',
        category: 'KEY EVIDENCE',
        x: '38%',
        y: '45%',
        icon: '⚡',
        evidenceTitle: 'Breaker Substation Bypass Log',
        isKey: true,
        type: 'evidence',
        shortClue: 'High-voltage industrial circuit breaker switch.',
        description: 'Diagnostic log: Breaker #4 powering the server vault was mechanically tripped off at 01:52 AM using an administrative override keycard registered to Zayn Farooq!',
        deduction: 'Zayn claimed he was home at 11 PM. This electronic keycard proves he was physically inside the electrical substation at 01:52 AM!'
      },
      {
        id: 'generator_relay',
        title: 'Bilal\'s Generator Control Panel',
        category: 'ALIBI CORROBORATION',
        x: '75%',
        y: '55%',
        icon: '⚙️',
        type: 'flavor',
        shortClue: 'Industrial diesel generator interface and switchboard.',
        description: 'System log confirms Bilal Ahmed engaged the auxiliary diesel generator sequence at 01:55 AM to restore emergency campus lights.',
        deduction: 'Corroborates Bilal\'s alibi. He was responding to the power failure, not causing it.'
      },
      {
        id: 'voltage_transformer',
        title: 'Substation Transformer Coil',
        category: 'DETECTIVE CURIOSITY',
        x: '18%',
        y: '62%',
        icon: '🔋',
        type: 'flavor',
        shortClue: 'Heavy copper-wound electrical transformer.',
        description: 'Warning sign reads: "DANGER 10,000 VOLTS - AUTHORIZED PERSONNEL ONLY". Fresh scuff marks near the maintenance ladder.',
        deduction: 'The intruder knew the exact electrical layout of the facility.'
      }
    ];
  } else if (locName.includes('cyber')) {
    roomTheme = {
      accent: 'var(--purple)',
      glow: 'rgba(168, 85, 247, 0.4)',
      bgGradient: 'linear-gradient(135deg, #140924 0%, #220f38 50%, #0d1a33 100%)',
      badge: 'FORENSIC INVESTIGATION • CYBER DEFENSE LAB'
    };
    hotspots = [
      {
        id: 'pentest_rig',
        title: 'Penetration Testing Station',
        category: 'RED HERRING EVIDENCE',
        x: '42%',
        y: '50%',
        icon: '🛡️',
        evidenceTitle: 'Firewall Penetration Test Report',
        isKey: false,
        type: 'evidence',
        shortClue: 'Multi-screen offensive cybersecurity terminal.',
        description: 'Prof. Nadia Vance\'s automated pen-testing logs from 01:30 AM: All exploits were targeted against an isolated local loopback (127.0.0.1) virtual machine.',
        deduction: 'Prof. Vance was working late on cyber security exercises, but none of her scripts touched the production server vault!'
      },
      {
        id: 'nadia_inbox',
        title: 'Department Chair Desk Memo',
        category: 'RED HERRING EVIDENCE',
        x: '75%',
        y: '60%',
        icon: '📜',
        evidenceTitle: 'Disciplinary Committee Memo',
        isKey: false,
        type: 'evidence',
        shortClue: 'Formal correspondence and faculty memoranda.',
        description: 'An angry letter from Prof. Vance condemning university budget cuts to the ethical hacking lab. Aggressive rhetoric, but completely unrelated to the sabotage.',
        deduction: 'Red herring! She had disagreements with university administration, but was not the perpetrator.'
      },
      {
        id: 'network_packet_monitor',
        title: 'Live Packet Sniffer Monitor',
        category: 'NETWORK MONITOR',
        x: '18%',
        y: '35%',
        icon: '📡',
        type: 'flavor',
        shortClue: 'Wireshark packet stream analyzing campus traffic.',
        description: 'Real-time telemetry showing anomalous internal subnet traffic originating from the basement network corridor around 01:45 AM.',
        deduction: 'Points toward the Basement Network Hub as the intruder\'s prep area.'
      }
    ];
  } else if (locName.includes('basement') || locName.includes('hub')) {
    roomTheme = {
      accent: 'var(--emerald)',
      glow: 'rgba(52, 211, 153, 0.4)',
      bgGradient: 'linear-gradient(135deg, #061712 0%, #0a261d 50%, #081a24 100%)',
      badge: 'FORENSIC INVESTIGATION • BASEMENT NETWORK HUB'
    };
    hotspots = [
      {
        id: 'workbench_sticky',
        title: 'Hardware Maintenance Workbench',
        category: 'CIPHER CLUE',
        x: '32%',
        y: '55%',
        icon: '📋',
        evidenceTitle: 'Hardware Workbench Clue Note',
        isKey: false,
        type: 'evidence',
        shortClue: 'Zayn\'s hardware repair bench and toolkit.',
        description: 'Beneath cable strippers lies an open packaging sleeve for a programmable USB Keystroke Injector, with a neon sticky note: "Default Vault Terminal Port: 8044"!',
        deduction: 'Provides the crucial 4-digit code (8044) required to crack the Vault Recovery Console!'
      },
      {
        id: 'zayn_locker',
        title: 'Zayn\'s Encrypted Equipment Locker',
        category: 'CIPHER LOCKED',
        x: '78%',
        y: '48%',
        icon: isPuzzleSolved('Locker') || isPuzzleSolved('Cipher') ? '🔓' : '🔒',
        evidenceTitle: 'Grade-Tampering Wire Ledger',
        isKey: true,
        type: 'puzzle_item',
        isLocked: !isPuzzleSolved('Locker') && !isPuzzleSolved('Cipher'),
        puzzleHint: 'Requires cipher: [breaker number: 4] + [target: blackout] -> breaker4blackout',
        shortClue: 'Heavy steel locker secured with an alphanumeric digital dial.',
        description: isPuzzleSolved('Locker') || isPuzzleSolved('Cipher')
          ? 'Locker OPENED! Found an illicit ledger recording $20,000 in cryptocurrency payments from students to alter final exam grades! The blackout was staged to destroy audit logs before Monday!'
          : 'Locker keypad reads: "ENTER MASTER CIPHER: [breaker #] + [target word]". Solve this cipher in Ciphers & Decryption!',
        deduction: 'Irrefutable proof of motive: Cover-up! Zayn needed to erase the database audit logs before the morning inspection.'
      },
      {
        id: 'isp_subpoena',
        title: 'Telecom ISP Subpoena Document',
        category: 'KEY EVIDENCE',
        x: '55%',
        y: '70%',
        icon: '📄',
        evidenceTitle: 'Home ISP Bandwidth Audit',
        isKey: true,
        type: 'evidence',
        shortClue: 'Official telecom network activity records.',
        description: 'Telecom ISP subpoena for Zayn\'s home IP: Exactly ZERO network packets or video streaming between 23:00 PM and 04:30 AM. Completely shatters his Netflix alibi!',
        deduction: 'Zayn was never at home streaming movies. He was on campus executing the blackout and server sabotage!'
      },
      {
        id: 'fiber_spools',
        title: 'Fiber Optic Cable Spools',
        category: 'HARDWARE SUPPLIES',
        x: '14%',
        y: '42%',
        icon: '🧰',
        type: 'flavor',
        shortClue: 'Heavy spools of fiber optic cable and safety gloves.',
        description: 'Orange single-mode fiber spools used for datacenter links. Zayn\'s work apron is draped over the spool.',
        deduction: 'Standard maintenance equipment.'
      }
    ];
  } else if (locName.includes('lab')) {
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
  } else if (locName.includes('dean')) {
    roomTheme = {
      accent: 'var(--amber)',
      glow: 'rgba(251, 191, 36, 0.45)',
      bgGradient: 'linear-gradient(135deg, #1b0b18 0%, #2b1310 50%, #0f0918 100%)',
      badge: 'HARD CASE • EXECUTIVE DEAN OFFICE'
    };
    hotspots = [
      {
        id: 'rejection_bin',
        title: 'Shredder Waste Bin',
        category: 'KEY EVIDENCE',
        x: '24%',
        y: '68%',
        icon: '📄',
        evidenceTitle: 'Promotion Rejection Memo',
        isKey: true,
        type: 'evidence',
        shortClue: 'Crumpled letter near the mahogany desk.',
        description: 'Furious handwritten note by Tariq Mehmood: "They promoted an outsider over me after 12 years—they will pay!"',
        deduction: 'Establishes Tariq Mehmood\'s primary motive: Revenge!'
      },
      {
        id: 'desk_blotter',
        title: 'Leather Desk Blotter',
        category: 'CIPHER CLUE',
        x: '50%',
        y: '60%',
        icon: '🗒️',
        evidenceTitle: 'Vault Blueprint Memo',
        isKey: false,
        type: 'evidence',
        shortClue: 'Hidden sticky note under the blotter.',
        description: 'Note reads: "Emergency Titanium Wall Safe Reset PIN: 4058".',
        deduction: 'Use 4058 on the Dean\'s Wall Safe keypad!'
      },
      {
        id: 'dean_safe',
        title: 'Titanium Wall Safe',
        category: 'LOCKED VAULT',
        x: '76%',
        y: '42%',
        icon: isPuzzleSolved('Safe') ? '🔓' : '🔐',
        evidenceTitle: 'Dean\'s Internal Audit File',
        isKey: true,
        type: 'puzzle_item',
        isLocked: !isPuzzleSolved('Safe'),
        shortClue: 'Heavy wall safe needing 4-digit reset PIN.',
        description: isPuzzleSolved('Safe')
          ? 'Safe UNLOCKED! Report recommends Tariq\'s dismissal for falsifying security drills!'
          : 'Requires 4-digit Wall Safe Code (check Desk Blotter for 4058).',
        deduction: 'Proves Tariq acted out of Revenge against the Dean.'
      }
    ];
  } else if (locName.includes('biometric') || locName.includes('security room')) {
    roomTheme = {
      accent: 'var(--coral)',
      glow: 'rgba(251, 113, 133, 0.45)',
      bgGradient: 'linear-gradient(135deg, #16050d 0%, #240c1a 50%, #090b16 100%)',
      badge: 'HARD CASE • BIOMETRIC SECURITY ROOM'
    };
    hotspots = [
      {
        id: 'badge_alert',
        title: 'RFID Cloning Detector',
        category: 'KEY EVIDENCE',
        x: '30%',
        y: '48%',
        icon: '💳',
        evidenceTitle: 'Cloned Master Badge Alert',
        isKey: true,
        type: 'evidence',
        shortClue: 'Flashing guard alert log.',
        description: 'Cloning alert: Zoya\'s badge was cloned from Guard Terminal #1! Security Matrix Prefix: 73.',
        deduction: 'Zoya was framed — combine 73 with Chemistry suffix!'
      },
      {
        id: 'override_console',
        title: 'Camera Loop Console',
        category: 'LOCKED MATRIX',
        x: '70%',
        y: '45%',
        icon: isPuzzleSolved('Matrix') ? '💻' : '🔒',
        evidenceTitle: 'Guard Console Override Log',
        isKey: true,
        type: 'puzzle_item',
        isLocked: !isPuzzleSolved('Matrix'),
        shortClue: 'Protected by 4-digit Security Matrix PIN.',
        description: isPuzzleSolved('Matrix')
          ? 'DECRYPTED! Tariq Mehmood\'s thumbprint ran the camera loop script at 00:04 AM!'
          : 'Requires 4-digit Matrix PIN: Security Prefix (73) + Chemistry Suffix.',
        deduction: 'Directly places Chief Officer Tariq at the crime!'
      }
    ];
  } else if (locName.includes('chemistry')) {
    roomTheme = {
      accent: 'var(--emerald)',
      glow: 'rgba(52, 211, 153, 0.4)',
      bgGradient: 'linear-gradient(135deg, #061b14 0%, #0d2a20 50%, #050a14 100%)',
      badge: 'HARD CASE • CHEMISTRY FORENSICS WING'
    };
    hotspots = [
      {
        id: 'acid_bin',
        title: 'Acid-Etched Burner Tray',
        category: 'CIPHER CLUE',
        x: '36%',
        y: '62%',
        icon: '🧪',
        evidenceTitle: 'Burned Acid-Lab Receipt',
        isKey: false,
        type: 'evidence',
        shortClue: 'Half-melted RFID cloner receipt.',
        description: 'Charred receipt for blank RFID cloner kit. Suffix digits clearly read: 91.',
        deduction: 'Combine with Security Prefix (73) -> 7391!'
      },
      {
        id: 'elena_audit',
        title: 'Symposium Attendance Log',
        category: 'VERIFIED ALIBI',
        x: '72%',
        y: '50%',
        icon: '📋',
        evidenceTitle: 'Elena\'s Symposium Roll',
        isKey: false,
        type: 'evidence',
        shortClue: 'Signed auditorium speaker ledger.',
        description: 'Confirms Dr. Elena Rostova was lecturing live to 80 students until 01:30 AM.',
        deduction: 'Clears Elena of suspicion.'
      }
    ];
  } else if (locName.includes('garage')) {
    roomTheme = {
      accent: 'var(--cyan)',
      glow: 'rgba(34, 211, 238, 0.4)',
      bgGradient: 'linear-gradient(135deg, #07101f 0%, #101e33 50%, #050811 100%)',
      badge: 'HARD CASE • UNDERGROUND GARAGE B2'
    };
    hotspots = [
      {
        id: 'suv_tracks',
        title: 'Security SUV #04 Tire Tracks',
        category: 'KEY EVIDENCE',
        x: '48%',
        y: '68%',
        icon: '🚙',
        evidenceTitle: 'Garage Gate Tire & Mud Cast',
        isKey: true,
        type: 'evidence',
        shortClue: 'Fresh heavy tire marks near gate.',
        description: 'Security SUV #04 (assigned exclusively to Tariq) exited underground bay at 00:22 AM—NOT patrolling the south gate!',
        deduction: 'Shatters Tariq\'s south-gate patrol alibi!'
      }
    ];
  } else if (locName.includes('helipad') || locName.includes('rooftop')) {
    roomTheme = {
      accent: 'var(--primary)',
      glow: 'rgba(139, 92, 246, 0.45)',
      bgGradient: 'linear-gradient(135deg, #0b081f 0%, #1a1038 50%, #060914 100%)',
      badge: 'HARD CASE • ROOFTOP HELIPAD'
    };
    hotspots = [
      {
        id: 'drone_blackbox',
        title: 'Drone Launch Telemetry',
        category: 'CIPHER CLUE',
        x: '32%',
        y: '55%',
        icon: '🛸',
        evidenceTitle: 'Drone Launch Blackbox',
        isKey: false,
        type: 'evidence',
        shortClue: 'Signal header left on launch pad.',
        description: 'Autonomous drone lifted off at 00:18 AM. Header: PHANTOM_PROTOCOL_91.',
        deduction: 'Hint for Drone Passkey: phantom91vault!'
      },
      {
        id: 'drone_relay',
        title: 'Encrypted Satellite Relay',
        category: 'LOCKED PAYLOAD',
        x: '68%',
        y: '46%',
        icon: isPuzzleSolved('Drone') ? '📡' : '🔒',
        evidenceTitle: 'Decrypted Drone Payload',
        isKey: true,
        type: 'puzzle_item',
        isLocked: !isPuzzleSolved('Drone'),
        shortClue: 'Needs Drone Relay Passkey.',
        description: isPuzzleSolved('Drone')
          ? 'PAYLOAD CRACKED! Accreditation keys dumped externally to ruin the Dean\'s department!'
          : 'Crack Drone Relay Decryption Key (phantom91vault) in Mini-Games!',
        deduction: 'Confirms deliberate Revenge sabotage.'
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          {/* 3-Mode Detective Vision Switcher */}
          <div style={{
            display: 'inline-flex',
            backgroundColor: 'rgba(255,255,255,0.06)',
            padding: '0.2rem',
            borderRadius: '9999px',
            border: '1px solid var(--glass-border)',
            gap: '0.2rem'
          }}>
            {[
              { id: 'flashlight', label: '🔦 Flashlight' },
              { id: 'uv', label: '🟣 UV Light' },
              { id: 'normal', label: '👁️ Lights ON' }
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => { sfx.playClick(); setVisionMode(m.id); }}
                style={{
                  padding: '0.28rem 0.65rem',
                  borderRadius: '9999px',
                  border: 'none',
                  backgroundColor: visionMode === m.id ? 'var(--primary)' : 'transparent',
                  color: visionMode === m.id ? '#fff' : 'var(--text-muted)',
                  fontSize: '0.72rem',
                  fontFamily: 'var(--font-tech)',
                  cursor: 'pointer',
                  fontWeight: 700
                }}
              >
                {m.label}
              </button>
            ))}
          </div>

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
        onMouseMove={handlePointerMove}
        onTouchMove={handlePointerMove}
        style={{
          flexGrow: 1,
          position: 'relative',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          border: `2px solid ${roomTheme.accent}`,
          boxShadow: `0 0 40px rgba(0, 0, 0, 0.8), 0 0 25px ${roomTheme.glow}`,
          background: roomTheme.bgGradient,
          cursor: 'crosshair',
          minHeight: '260px'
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

          {/* CASE 002 ROOM 1: MAIN SERVER VAULT */}
          {locName.includes('vault') && (
            <g>
              {/* Mainframe Server Racks */}
              <rect x="50" y="140" width="130" height="300" rx="6" fill="#030712" stroke="#22D3EE" strokeWidth="2" />
              <line x1="60" y1="190" x2="170" y2="190" stroke="#1f2937" strokeWidth="2" />
              <line x1="60" y1="250" x2="170" y2="250" stroke="#1f2937" strokeWidth="2" />
              <line x1="60" y1="310" x2="170" y2="310" stroke="#1f2937" strokeWidth="2" />
              <line x1="60" y1="370" x2="170" y2="370" stroke="#1f2937" strokeWidth="2" />
              <circle cx="75" cy="165" r="4" fill="#ef4444" />
              <circle cx="95" cy="165" r="4" fill="#ef4444" />
              <text x="110" y="170" fill="#ef4444" fontFamily="monospace" fontSize="9">ALERT</text>

              {/* Center Mainframe Screen with Ransomware Alert */}
              <rect x="300" y="120" width="400" height="180" rx="8" fill="#05050d" stroke="#ef4444" strokeWidth="3" />
              <rect x="315" y="135" width="370" height="150" fill="#180408" />
              <text x="330" y="170" fill="#f43f5e" fontFamily="monospace" fontSize="16" fontWeight="bold">!!! RANSOMWARE ENCRYPTED !!!</text>
              <text x="330" y="200" fill="#fda4af" fontFamily="monospace" fontSize="12">ACADEMIC EXAM DATABASE LOCKED</text>
              <text x="330" y="225" fill="#fde047" fontFamily="monospace" fontSize="11">RANSOM: 5 BITCOIN BY MONDAY 08:00 AM</text>
              <text x="330" y="250" fill="#64748b" fontFamily="monospace" fontSize="10">LOCAL TRIGGER VIA TERMINAL 2 @ 01:58 AM</text>

              {/* Vault Biometric Door on Right */}
              <rect x="820" y="140" width="120" height="300" rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="3" />
              <rect x="850" y="260" width="35" height="50" rx="4" fill="#090d16" stroke="#ef4444" strokeWidth="2" />
              <circle cx="867" cy="285" r="8" fill="#450a0a" stroke="#ef4444" strokeWidth="1.5" />
              <text x="835" y="335" fill="#f87171" fontFamily="monospace" fontSize="9">[POWER OFFLINE]</text>

              {/* Console Desks */}
              <polygon points="180,380 440,380 400,500 130,500" fill="#0f172a" stroke="#22D3EE" strokeWidth="2" />
              <rect x="220" y="320" width="110" height="60" rx="4" fill="#020617" stroke="#22D3EE" strokeWidth="1.5" />
              <text x="230" y="350" fill="#22D3EE" fontFamily="monospace" fontSize="9">&gt; TERMINAL 2</text>
              <text x="230" y="365" fill="#f43f5e" fontFamily="monospace" fontSize="8">&gt; USB INJECTOR</text>

              {/* Terminal 1 / Recovery Console */}
              <polygon points="560,380 820,380 780,500 510,500" fill="#0f172a" stroke="#7C5CFF" strokeWidth="2" />
              <rect x="620" y="320" width="110" height="60" rx="4" fill="#020617" stroke="#a855f7" strokeWidth="1.5" />
              <text x="630" y="350" fill="#c084fc" fontFamily="monospace" fontSize="9">&gt; RECOVERY SHELL</text>
              <text x="630" y="365" fill="#eab308" fontFamily="monospace" fontSize="8">&gt; PORT LOCKED</text>
            </g>
          )}

          {/* CASE 002 ROOM 2: HIGH-VOLTAGE BREAKER ROOM */}
          {locName.includes('breaker') && (
            <g>
              {/* Transformer Unit */}
              <rect x="80" y="160" width="160" height="280" rx="8" fill="#1e1b18" stroke="#f59e0b" strokeWidth="3" />
              <line x1="90" y1="220" x2="230" y2="220" stroke="#451a03" strokeWidth="3" />
              <line x1="90" y1="300" x2="230" y2="300" stroke="#451a03" strokeWidth="3" />
              <text x="95" y="195" fill="#f59e0b" fontFamily="monospace" fontSize="13" fontWeight="bold">DANGER: 10,000V</text>

              {/* Main Breaker Panel on Back Wall */}
              <rect x="320" y="120" width="360" height="220" rx="8" fill="#27272a" stroke="#d4d4d8" strokeWidth="4" />
              <rect x="340" y="140" width="60" height="90" rx="4" fill="#18181b" stroke="#22c55e" strokeWidth="2" />
              <text x="352" y="180" fill="#22c55e" fontSize="14" fontWeight="bold">#1 ON</text>
              <rect x="420" y="140" width="60" height="90" rx="4" fill="#18181b" stroke="#22c55e" strokeWidth="2" />
              <text x="432" y="180" fill="#22c55e" fontSize="14" fontWeight="bold">#2 ON</text>
              <rect x="500" y="140" width="60" height="90" rx="4" fill="#18181b" stroke="#22c55e" strokeWidth="2" />
              <text x="512" y="180" fill="#22c55e" fontSize="14" fontWeight="bold">#3 ON</text>

              {/* Breaker #4 (TRIPPED DOWN) */}
              <rect x="580" y="140" width="70" height="90" rx="4" fill="#450a0a" stroke="#ef4444" strokeWidth="3" />
              <text x="588" y="180" fill="#ef4444" fontSize="14" fontWeight="bold">#4 OFF</text>
              <text x="588" y="210" fill="#fca5a5" fontSize="8">[TRIPPED]</text>
              <text x="340" y="260" fill="#fde047" fontFamily="monospace" fontSize="11">&gt; BREAKER #4: VAULT POWER SABOTAGE @ 01:52 AM</text>
              <text x="340" y="280" fill="#a1a1aa" fontFamily="monospace" fontSize="9">&gt; AUTH CARD: ZAYN FAROOQ (#8821)</text>

              {/* Diesel Generator Panel on Right */}
              <rect x="740" y="160" width="180" height="260" rx="8" fill="#1c1917" stroke="#38bdf8" strokeWidth="2" />
              <rect x="760" y="190" width="140" height="60" fill="#0c4a6e" />
              <text x="770" y="215" fill="#38bdf8" fontFamily="monospace" fontSize="10">DIESEL AUXILIARY</text>
              <text x="770" y="235" fill="#34d399" fontFamily="monospace" fontSize="9">&gt; BILAL ENGAGED 01:55</text>
            </g>
          )}

          {/* CASE 002 ROOM 3: CYBER DEFENSE LAB */}
          {locName.includes('cyber') && (
            <g>
              {/* Multi-Screen Pen-Testing Desk */}
              <polygon points="200,340 800,340 740,490 150,490" fill="#180b2b" stroke="#a855f7" strokeWidth="3" />
              {/* Large Monitor 1 */}
              <rect x="250" y="210" width="140" height="90" rx="5" fill="#030712" stroke="#a855f7" strokeWidth="2" />
              <rect x="260" y="220" width="120" height="70" fill="#1e1035" />
              <text x="270" y="245" fill="#c084fc" fontFamily="monospace" fontSize="9">PEN-TEST SUITE</text>
              <text x="270" y="265" fill="#34d399" fontFamily="monospace" fontSize="8">TARGET: 127.0.0.1</text>
              <text x="270" y="280" fill="#38bdf8" fontFamily="monospace" fontSize="7">[SANDBOX ISOLATED]</text>

              {/* Large Monitor 2: Wireshark Stream */}
              <rect x="430" y="190" width="160" height="110" rx="5" fill="#030712" stroke="#22d3ee" strokeWidth="2" />
              <rect x="440" y="200" width="140" height="90" fill="#082f49" />
              <text x="450" y="225" fill="#38bdf8" fontFamily="monospace" fontSize="9">PACKET CAPTURE</text>
              <text x="450" y="245" fill="#fde047" fontFamily="monospace" fontSize="8">ANOMALY: BASEMENT HUB</text>
              <text x="450" y="265" fill="#a5f3fc" fontFamily="monospace" fontSize="7">ARP SPOOF DETECTED</text>

              {/* Monitor 3 */}
              <rect x="630" y="210" width="130" height="90" rx="5" fill="#030712" stroke="#ec4899" strokeWidth="2" />
              <rect x="640" y="220" width="110" height="70" fill="#2e081d" />
              <text x="650" y="250" fill="#f472b6" fontFamily="monospace" fontSize="9">PROF. VANCE</text>
              <text x="650" y="270" fill="#fbcfe8" fontFamily="monospace" fontSize="8">DEFENSE LAB</text>

              {/* Disciplinary Memo on Desk */}
              <rect x="620" y="370" width="70" height="45" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
              <text x="628" y="390" fill="#dc2626" fontSize="7" fontWeight="bold">BUDGET MEMO</text>
              <text x="628" y="405" fill="#1e293b" fontSize="6">ETHICAL HACKING</text>
            </g>
          )}

          {/* CASE 002 ROOM 4: BASEMENT NETWORK HUB */}
          {(locName.includes('basement') || locName.includes('hub')) && (
            <g>
              {/* Subterranean Conduits & Cable Trunks */}
              <rect x="80" y="90" width="840" height="20" fill="#18181b" stroke="#3f3f46" />
              <line x1="120" y1="110" x2="120" y2="400" stroke="#f97316" strokeWidth="4" />
              <line x1="140" y1="110" x2="140" y2="400" stroke="#0ea5e9" strokeWidth="4" />
              <line x1="160" y1="110" x2="160" y2="400" stroke="#22c55e" strokeWidth="4" />

              {/* Maintenance Workbench on Left */}
              <polygon points="180,360 480,360 440,490 120,490" fill="#14211b" stroke="#10b981" strokeWidth="2" />
              {/* Rubber ducky open box */}
              <rect x="220" y="325" width="60" height="35" rx="3" fill="#18181b" stroke="#f59e0b" strokeWidth="1.5" />
              <text x="228" y="345" fill="#f59e0b" fontFamily="monospace" fontSize="7">USB INJECT</text>
              {/* Sticky note */}
              <rect x="300" y="325" width="45" height="40" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
              <text x="305" y="342" fill="#1c1917" fontFamily="sans-serif" fontSize="7" fontWeight="bold">PORT:</text>
              <text x="305" y="356" fill="#dc2626" fontFamily="monospace" fontSize="10" fontWeight="bold">8044</text>

              {/* Zayn's Encrypted Equipment Locker on Right */}
              <rect x="680" y="160" width="180" height="280" rx="6" fill="#0f172a" stroke="#10b981" strokeWidth="3" />
              <line x1="770" y1="160" x2="770" y2="440" stroke="#1e293b" strokeWidth="2" />
              <rect x="710" y="270" width="30" height="40" rx="3" fill="#020617" stroke="#10b981" strokeWidth="1.5" />
              <circle cx="725" cy="290" r="5" fill="#052e16" stroke="#34d399" />
              <text x="695" y="210" fill="#34d399" fontFamily="monospace" fontSize="10">ZAYN'S LOCKER</text>
              <text x="695" y="230" fill="#6ee7b7" fontFamily="monospace" fontSize="8">[ENCRYPTED]</text>

              {/* Telecom ISP Subpoena on Bench */}
              <rect x="420" y="420" width="80" height="55" rx="2" fill="#fff" opacity="0.9" stroke="#94a3b8" />
              <text x="430" y="440" fill="#0f172a" fontSize="8" fontWeight="bold">ISP AUDIT</text>
              <text x="430" y="455" fill="#dc2626" fontSize="7">0 BYTES TRAFFIC</text>
              <text x="430" y="468" fill="#475569" fontSize="6">ALIBI FALSE</text>
            </g>
          )}

          {/* ROOM 1: COMPUTER LAB 3 */}
          {locName.includes('lab') && !locName.includes('cyber') && (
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

          {/* ROOM 4: FACULTY OFFICE (Case #001) */}
          {!locName.includes('lab') && !locName.includes('café') && !locName.includes('cafe') && !locName.includes('parking') && !locName.includes('vault') && !locName.includes('breaker') && !locName.includes('cyber') && !locName.includes('basement') && !locName.includes('hub') && (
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

        {/* Dark-Room Flashlight / UV Blacklight Beam Mask Overlay */}
        {visionMode !== 'normal' && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              zIndex: 25,
              background:
                visionMode === 'flashlight'
                  ? `radial-gradient(circle 210px at ${cursorPos.x}% ${cursorPos.y}%, rgba(255, 250, 220, 0.08) 0%, rgba(2, 4, 16, 0.45) 55%, rgba(2, 4, 16, 0.92) 100%)`
                  : `radial-gradient(circle 220px at ${cursorPos.x}% ${cursorPos.y}%, rgba(192, 132, 252, 0.25) 0%, rgba(88, 28, 135, 0.55) 60%, rgba(12, 4, 28, 0.92) 100%)`
            }}
          />
        )}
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