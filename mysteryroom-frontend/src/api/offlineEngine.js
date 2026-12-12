/**
 * Browser-Side Game Engine for Static Hosting (Netlify) & Offline Demo Mode.
 * Automatically activates when the Spring Boot backend is not running (e.g. Netlify deployment),
 * persisting investigations, clues, puzzles, scores, and user accounts in localStorage.
 */

const STORAGE_KEY = 'mysteryroom_netlify_db_v1';

const SEED_CASES = [
  {
    id: 1,
    caseNumber: 'CASE #001',
    title: 'The Missing Prototype',
    description:
      "Quick Case (Easy): Ayesha's encrypted 'SmartAttend' USB vanished from Computer Lab 3. Check 2 scenes, crack 1 desk keypad, and expose the thief!",
    difficulty: 'EASY',
    correctMotive: 'Money / selling to a rival',
    culpritSuspectId: 101,
    solutionExplanation:
      'Hamza Raza entered Lab 3 at 21:47 PM using RFID Card #4092, stole the SmartAttend USB drive, and met a TechNova buyer at Campus Café at 22:10 PM for a $15,000 bounty.',
    suspects: [
      {
        id: 101,
        name: 'Hamza Raza',
        occupation: 'Computer Lab Assistant',
        relationshipToVictim: 'Assisted Ayesha with lab server access; had night shift privileges',
        statement:
          'I checked all the lab workstations before locking up, left at 6 PM sharp, and went straight home to sleep. I had nothing to do with any USB drive.',
        alibi: 'Claims he was at home sleeping from 6:30 PM onward throughout the entire night.'
      },
      {
        id: 102,
        name: 'Dr. Kamran Shah',
        occupation: 'Senior Professor & Project Supervisor',
        relationshipToVictim: "Supervising Ayesha's final year project; holds master department keys",
        statement:
          "Ayesha's prototype is revolutionary for our department's accreditation. I was attending the annual faculty dean's dinner at the city center hotel.",
        alibi: 'Attended the Grand Faculty Dinner between 18:30 and 22:30 with over fifty university staff.'
      },
      {
        id: 103,
        name: 'Sana Tariq',
        occupation: 'Final-Year Classmate & Academic Rival',
        relationshipToVictim: 'Competitor for the university Valedictorian award and tech incubator grant',
        statement: "Ayesha and I argued last month, but I don't steal! I left the campus café by 21:45 PM.",
        alibi: 'Claims she was seated in the campus café studying until approximately 21:45 PM.'
      }
    ],
    locations: [
      {
        id: 11,
        name: 'Computer Lab 3',
        description: "Software engineering lab with SmartAttend workstation, RFID door scanner, and Hamza's locked desk."
      },
      {
        id: 12,
        name: 'Campus Café',
        description: 'Student café across the quad where a secret late-night buyer handoff occurred.'
      }
    ],
    puzzles: [
      {
        id: 1001,
        title: 'Lab Desk Drawer PIN',
        type: 'CODE',
        question:
          "Hamza's drawer has a 4-digit keypad lock. Clue: SmartAttend Demo Day date (DD/MM) on the Lab 3 whiteboard!",
        hint: 'Check the Computer Lab 3 Whiteboard clue: Demo Day is 24/09 -> enter 2409.',
        answer: '2409'
      }
    ],
    evidence: [
      {
        id: 1101,
        locationId: 11,
        locationName: 'Computer Lab 3',
        title: 'Lab 3 Electronic Access Log',
        type: 'ACCESS_LOG',
        content: 'RFID log: Hamza Raza swiped Card #4092 at 21:47 PM — shattering his 6 PM home alibi!',
        isKey: true,
        lockedByPuzzleId: null
      },
      {
        id: 1102,
        locationId: 11,
        locationName: 'Computer Lab 3',
        title: 'Computer Lab 3 Whiteboard',
        type: 'PHOTO',
        content: "Whiteboard note: 'SmartAttend Official Demo Day: 24/09' (Drawer PIN clue: 2409).",
        isKey: false,
        lockedByPuzzleId: null
      },
      {
        id: 1103,
        locationId: 12,
        locationName: 'Campus Café',
        title: 'Campus Café Register Receipt',
        type: 'RECEIPT',
        content: 'Friday 22:10 PM receipt for 2 caramel coffees paid with Visa #8842 (Hamza Raza).',
        isKey: true,
        lockedByPuzzleId: null
      },
      {
        id: 1104,
        locationId: 11,
        locationName: 'Computer Lab 3',
        title: 'Confidential TechNova Acquisition Email',
        type: 'DOCUMENT',
        content:
          "Decrypted from locked drawer: TechNova offered Hamza a $15,000 bounty to sell Ayesha's USB prototype!",
        isKey: true,
        lockedByPuzzleId: 1001
      }
    ]
  },
  {
    id: 2,
    caseNumber: 'CASE #002',
    title: 'The Server Vault Blackout',
    description:
      "Medium Case: At 02:00 AM, the central server vault suffered power sabotage and a ransomware attack. Explore 3 locations, crack 2 locks, and expose the insider's cover-up!",
    difficulty: 'MEDIUM',
    correctMotive: 'Cover-up',
    culpritSuspectId: 201,
    solutionExplanation:
      'Zayn Farooq tripped Breaker #4 at 01:52 AM with his admin keycard, launched ransomware from Terminal 2 at 01:58 AM, and fabricated a Netflix alibi to cover up a $20,000 grade-tampering scheme.',
    suspects: [
      {
        id: 201,
        name: 'Zayn Farooq',
        occupation: 'Senior Network Infrastructure Admin',
        relationshipToVictim: 'Supervised datacenter cooling, network routers, and backup power units',
        statement:
          'I checked all the fiber trunks in the basement before 11 PM, then drove straight home to stream movies on Netflix all night.',
        alibi: 'Claims he was at his off-campus apartment streaming movies from 11:30 PM until Sunday morning.'
      },
      {
        id: 202,
        name: 'Prof. Nadia Vance',
        occupation: 'Cybersecurity Department Head',
        relationshipToVictim: 'Designed the server vault firewall; opposed administrative budget cuts',
        statement:
          'I was in my 4th-floor lab running penetration tests on an isolated loopback sandbox (127.0.0.1).',
        alibi: 'Claims she was working late in her research lab between midnight and 03:00 AM.'
      },
      {
        id: 203,
        name: 'Bilal Ahmed',
        occupation: 'Campus Electrical & Security Specialist',
        relationshipToVictim: 'Holds physical master bypass keys to the electrical transformer room',
        statement: 'The voltage surge tripped alarms. I rushed down to the backup diesel generator room to reset relays.',
        alibi: 'Claims he was in the diesel generator room from 01:50 AM to 02:45 AM resetting power feeds.'
      }
    ],
    locations: [
      {
        id: 21,
        name: 'Main Server Vault',
        description: 'Mainframe chamber running Terminal 2 under flashing red emergency strobe lights.'
      },
      {
        id: 22,
        name: 'High-Voltage Breaker Room',
        description: 'Electrical substation housing Breaker #4 and auxiliary power panels.'
      },
      {
        id: 23,
        name: 'Basement Network Hub',
        description: "Subterranean fiber corridor with Zayn's maintenance workbench and equipment locker."
      }
    ],
    puzzles: [
      {
        id: 2001,
        title: 'Vault Terminal Port Code',
        type: 'CODE',
        question: 'Mainframe recovery console requires a 4-digit system port code.',
        hint: 'Sticky note on Basement workbench says: Default Vault Terminal Port 8044.',
        answer: '8044'
      },
      {
        id: 2002,
        title: 'Admin Locker Master Cipher',
        type: 'PASSWORD',
        question: "Zayn's locker passkey format: 'breaker' + [tripped breaker #] + 'blackout'.",
        hint: "Breaker #4 was tripped -> combine 'breaker', '4', and 'blackout' -> breaker4blackout.",
        answer: 'breaker4blackout'
      }
    ],
    evidence: [
      {
        id: 2101,
        locationId: 21,
        locationName: 'Main Server Vault',
        title: 'Ransomware Payload Script',
        type: 'DOCUMENT',
        content: 'Memory dump: Malware launched locally at Terminal 2 at 01:58 AM via physical USB keystroke injector.',
        isKey: true,
        lockedByPuzzleId: null
      },
      {
        id: 2102,
        locationId: 22,
        locationName: 'High-Voltage Breaker Room',
        title: 'Breaker Substation Bypass Log',
        type: 'ACCESS_LOG',
        content: "Substation log: Breaker #4 switched off at 01:52 AM with Zayn Farooq's admin override card!",
        isKey: true,
        lockedByPuzzleId: null
      },
      {
        id: 2103,
        locationId: 23,
        locationName: 'Basement Network Hub',
        title: 'Hardware Workbench Clue Note',
        type: 'PHOTO',
        content: "Empty USB injector box with sticky note: 'Default Vault Terminal Port: 8044'.",
        isKey: false,
        lockedByPuzzleId: null
      },
      {
        id: 2104,
        locationId: 21,
        locationName: 'Main Server Vault',
        title: 'Audit Log Deletion Script',
        type: 'NOTE',
        content: "Decrypted from Terminal 2: Script 'purge_audit_records.sh' set to erase academic grade history.",
        isKey: true,
        lockedByPuzzleId: 2001
      },
      {
        id: 2105,
        locationId: 23,
        locationName: 'Basement Network Hub',
        title: 'Home ISP Bandwidth Audit',
        type: 'RECEIPT',
        content: "ISP subpoena for Zayn's apartment: 0 bytes traffic between 23:00 and 04:30 AM (Netflix alibi disproven!).",
        isKey: true,
        lockedByPuzzleId: null
      },
      {
        id: 2106,
        locationId: 23,
        locationName: 'Basement Network Hub',
        title: 'Grade-Tampering Wire Ledger',
        type: 'DOCUMENT',
        content: "Decrypted from Zayn's locker: $20,000 in bribes to alter grades. Blackout was staged to cover up the trail!",
        isKey: true,
        lockedByPuzzleId: 2002
      }
    ]
  },
  {
    id: 3,
    caseNumber: 'CASE #003',
    title: "Phantom Protocol: Dean's Vault Heist",
    description:
      "Hard Case: At midnight, the Dean's titanium safe was breached, security feeds were looped, and encrypted accreditation keys were stolen via a rooftop drone. Search 5 locations, interrogate 4 suspects, and crack 3 chained locks!",
    difficulty: 'HARD',
    correctMotive: 'Revenge',
    culpritSuspectId: 301,
    solutionExplanation:
      "Chief Security Officer Tariq Mehmood cloned Zoya's badge, looped the security cameras at 00:04 AM, breached the Dean's safe (4058), and launched drone PHANTOM91VAULT out of revenge for losing his promotion.",
    suspects: [
      {
        id: 301,
        name: 'Tariq Mehmood',
        occupation: 'Chief Campus Security Officer',
        relationshipToVictim: 'Controlled master security matrices; recently passed over for Security Director promotion',
        statement:
          "I was conducting routine perimeter patrols around the south gate all night. Someone must have cloned Zoya's executive badge.",
        alibi: 'Claims he patrolled the south perimeter outside the building between 23:30 and 02:30 AM.'
      },
      {
        id: 302,
        name: 'Elena Rostova',
        occupation: 'Visiting Cryptography Fellow',
        relationshipToVictim: "Audited the Dean's safe firmware last semester",
        statement: 'I was lecturing at the late-night AI symposium in the Main Auditorium until 01:30 AM.',
        alibi: 'Confirmed keynote speaker at Main Auditorium with 80 attendees until 01:30 AM.'
      },
      {
        id: 303,
        name: 'Imran Qureshi',
        occupation: 'Vice Dean of Finance',
        relationshipToVictim: 'Disagreed with the Dean on campus security funding',
        statement: 'I left campus at 20:00 PM and signed into my gated residential community before 20:45 PM.',
        alibi: 'Residential gate biometric scan confirms entry at 20:42 PM with zero exits.'
      },
      {
        id: 304,
        name: 'Zoya Khan',
        occupation: "Dean's Executive Assistant",
        relationshipToVictim: 'Carries daily office clearance badge; her badge ID appeared on the door scanner',
        statement: "My badge was stolen from my locker earlier that evening! I never entered the Dean's office at midnight!",
        alibi: 'Reported her badge missing at 21:15 PM and stayed in the student hostel dorms.'
      }
    ],
    locations: [
      {
        id: 31,
        name: "Executive Dean's Office",
        description: 'Top-floor suite containing the breached titanium wall safe and personal shredder.'
      },
      {
        id: 32,
        name: 'Biometric Security Room',
        description: 'Central guard station controlling camera loops and RFID cloning diagnostics.'
      },
      {
        id: 33,
        name: 'Underground Parking Garage',
        description: 'Sub-level B2 bay showing tire marks and vehicle gate logs.'
      },
      {
        id: 34,
        name: 'Chemistry Forensics Wing',
        description: 'Restricted lab where acid-etched receipts and melted badge molds were dumped.'
      },
      {
        id: 35,
        name: 'Rooftop Helipad',
        description: 'High-altitude launch pad where an encrypted drone relayed stolen data offsite.'
      }
    ],
    puzzles: [
      {
        id: 3001,
        title: 'Security Matrix Override PIN',
        type: 'CODE',
        question:
          'Biometric Security Room terminal requires a 4-digit code split across 2 scenes: [Security Room Prefix] + [Chemistry Receipt Suffix].',
        hint: 'Combine Security Room alert prefix (73) with Chemistry Wing burned receipt suffix (91) -> 7391.',
        answer: '7391'
      },
      {
        id: 3002,
        title: 'Drone Relay Decryption Key',
        type: 'PASSWORD',
        question: "Rooftop drone blackbox requires passkey format: 'phantom' + [Chemistry Suffix] + 'vault'.",
        hint: "Combine 'phantom', '91', and 'vault' -> phantom91vault.",
        answer: 'phantom91vault'
      },
      {
        id: 3003,
        title: "Dean's Wall Safe Master Code",
        type: 'CODE',
        question: "Titanium wall safe requires the 4-digit executive vault serial from the Dean's blueprint memo.",
        hint: "Check the Vault Blueprint Memo inside the Executive Dean's Office -> 4058.",
        answer: '4058'
      }
    ],
    evidence: [
      {
        id: 3101,
        locationId: 32,
        locationName: 'Biometric Security Room',
        title: 'Cloned Master Badge Alert',
        type: 'ACCESS_LOG',
        content: "Cloning detector pinged Zoya's stolen badge from Guard Terminal #1 (Security Matrix Prefix: 73).",
        isKey: true,
        lockedByPuzzleId: null
      },
      {
        id: 3102,
        locationId: 34,
        locationName: 'Chemistry Forensics Wing',
        title: 'Burned Acid-Lab Receipt',
        type: 'RECEIPT',
        content: 'Charred thermal receipt for RFID blank cloner kit. Serial suffix clearly reads: 91.',
        isKey: false,
        lockedByPuzzleId: null
      },
      {
        id: 3103,
        locationId: 31,
        locationName: "Executive Dean's Office",
        title: 'Promotion Rejection Memo',
        type: 'DOCUMENT',
        content:
          "Furious handwritten note by Tariq Mehmood crumpled in bin: 'They promoted an outsider over me after 12 years—they will pay!'",
        isKey: true,
        lockedByPuzzleId: null
      },
      {
        id: 3104,
        locationId: 32,
        locationName: 'Biometric Security Room',
        title: 'Guard Console Override Log',
        type: 'ACCESS_LOG',
        content:
          "Unlocked Matrix Log: Camera loop script executed using Chief Security Officer Tariq's biometric thumbprint at 00:04 AM!",
        isKey: true,
        lockedByPuzzleId: 3001
      },
      {
        id: 3105,
        locationId: 33,
        locationName: 'Underground Parking Garage',
        title: 'Garage Gate Tire & Mud Cast',
        type: 'PHOTO',
        content:
          'Security SUV #04 (assigned exclusively to Tariq) exited underground bay at 00:22 AM—NOT patrolling the south gate.',
        isKey: true,
        lockedByPuzzleId: null
      },
      {
        id: 3106,
        locationId: 35,
        locationName: 'Rooftop Helipad',
        title: 'Drone Launch Blackbox',
        type: 'NOTE',
        content: 'Autonomous drone took off from helipad at 00:18 AM. Signal header: PHANTOM_PROTOCOL_91.',
        isKey: false,
        lockedByPuzzleId: null
      },
      {
        id: 3107,
        locationId: 35,
        locationName: 'Rooftop Helipad',
        title: 'Decrypted Drone Payload',
        type: 'DOCUMENT',
        content:
          "Recovered drone telemetry: Uploaded Dean's accreditation keys to destroy the department's national ranking in revenge!",
        isKey: true,
        lockedByPuzzleId: 3002
      },
      {
        id: 3108,
        locationId: 31,
        locationName: "Executive Dean's Office",
        title: 'Vault Blueprint Memo',
        type: 'NOTE',
        content: "Underneath desk blotter: 'Emergency Titanium Wall Safe Reset PIN: 4058'.",
        isKey: false,
        lockedByPuzzleId: null
      },
      {
        id: 3109,
        locationId: 34,
        locationName: 'Chemistry Forensics Wing',
        title: "Elena's Symposium Roll",
        type: 'DOCUMENT',
        content: 'Signed AI Auditorium attendance ledger confirming Elena Rostova was lecturing live until 01:30 AM.',
        isKey: false,
        lockedByPuzzleId: null
      },
      {
        id: 3110,
        locationId: 31,
        locationName: "Executive Dean's Office",
        title: "Dean's Internal Audit File",
        type: 'DOCUMENT',
        content:
          "Locked inside safe: Report recommending Tariq Mehmood's dismissal for falsifying security drills—proving his Revenge motive!",
        isKey: true,
        lockedByPuzzleId: 3003
      }
    ]
  }
];

function loadDb() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  const initial = {
    users: [
      { id: 1, username: 'detective', email: 'detective@mysteryroom.local', password: 'password123', role: 'PLAYER' },
      { id: 2, username: 'sherlock', email: 'sherlock@mysteryroom.local', password: 'password123', role: 'PLAYER' }
    ],
    investigations: [],
    nextInvId: 100
  };
  saveDb(initial);
  return initial;
}

function saveDb(db) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {}
}

function getCurrentUsername() {
  try {
    const u = localStorage.getItem('mysteryroom_user');
    if (u) return JSON.parse(u).username;
  } catch {}
  return 'detective';
}

function buildDashboard(inv, caseObj) {
  const totalTrackable = caseObj.evidence.length + caseObj.puzzles.length;
  const completedTrackable = inv.discoveredEvidenceIds.length + inv.solvedPuzzleIds.length;
  const progressPercentage = totalTrackable > 0 ? Math.min(100, Math.round((completedTrackable * 100) / totalTrackable)) : 0;

  return {
    id: inv.id,
    caseId: caseObj.id,
    caseNumber: caseObj.caseNumber,
    title: caseObj.title,
    description: caseObj.description,
    difficulty: caseObj.difficulty,
    status: inv.status,
    progressPercentage,
    discoveredEvidenceCount: inv.discoveredEvidenceIds.length,
    totalEvidenceCount: caseObj.evidence.length,
    solvedPuzzleCount: inv.solvedPuzzleIds.length,
    totalPuzzleCount: caseObj.puzzles.length,
    suspects: caseObj.suspects,
    locations: caseObj.locations.map((l) => ({
      ...l,
      visited: inv.visitedLocationIds.includes(l.id)
    })),
    discoveredEvidence: caseObj.evidence.filter((e) => inv.discoveredEvidenceIds.includes(e.id)),
    puzzles: caseObj.puzzles.map((p) => {
      const solved = inv.solvedPuzzleIds.includes(p.id);
      const unlockedEv = solved ? caseObj.evidence.find((e) => e.lockedByPuzzleId === p.id) : null;
      return {
        id: p.id,
        title: p.title,
        type: p.type,
        question: p.question,
        hint: p.hint,
        solved,
        unlockedEvidenceTitle: unlockedEv ? unlockedEv.title : null
      };
    })
  };
}

function buildResult(inv, caseObj) {
  const acc = inv.accusation;
  const accused = caseObj.suspects.find((s) => s.id === acc.accusedSuspectId);
  const realCulprit = caseObj.suspects.find((s) => s.id === caseObj.culpritSuspectId);
  const keyEvidence = caseObj.evidence.filter((e) => e.isKey);

  const totalTrackable = caseObj.evidence.length + caseObj.puzzles.length;
  const completedTrackable = inv.discoveredEvidenceIds.length + inv.solvedPuzzleIds.length;
  const completionPercentage = totalTrackable > 0 ? Math.min(100, Math.round((completedTrackable * 100) / totalTrackable)) : 0;

  return {
    investigationId: inv.id,
    caseId: caseObj.id,
    caseNumber: caseObj.caseNumber,
    caseTitle: caseObj.title,
    accusedSuspectId: acc.accusedSuspectId,
    accusedSuspectName: accused ? accused.name : 'Unknown',
    submittedMotive: acc.motive,
    isCulpritCorrect: acc.isCulpritCorrect,
    isMotiveCorrect: acc.isMotiveCorrect,
    totalScore: acc.score,
    scoreBreakdown: acc.breakdown,
    evidenceDiscoveredCount: inv.discoveredEvidenceIds.length,
    totalEvidenceCount: caseObj.evidence.length,
    puzzlesSolvedCount: inv.solvedPuzzleIds.length,
    totalPuzzleCount: caseObj.puzzles.length,
    completionPercentage,
    realCulpritName: realCulprit ? realCulprit.name : '',
    realCulpritOccupation: realCulprit ? realCulprit.occupation : '',
    realMotive: caseObj.correctMotive,
    realSolutionExplanation: caseObj.solutionExplanation,
    keyEvidenceTitles: keyEvidence.map((e) => e.title),
    submittedAt: acc.submittedAt
  };
}

function httpError(status, message) {
  const err = new Error(message);
  err.response = { status, data: { message } };
  return err;
}

export async function handleOfflineRequest(config) {
  const method = (config.method || 'get').toLowerCase();
  const url = config.url || '';
  const body = typeof config.data === 'string' ? JSON.parse(config.data || '{}') : config.data || {};
  const db = loadDb();
  const username = getCurrentUsername();

  // 1. AUTH: LOGIN
  if (method === 'post' && url === '/api/auth/login') {
    const user = db.users.find(
      (u) => u.username.toLowerCase() === String(body.username || '').trim().toLowerCase() && u.password === body.password
    );
    if (!user) throw httpError(401, 'Invalid username or password (Demo: detective / password123)');
    return {
      token: `netlify-demo-jwt-${user.id}`,
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role
    };
  }

  // 2. AUTH: REGISTER
  if (method === 'post' && url === '/api/auth/register') {
    const uname = String(body.username || '').trim();
    if (db.users.some((u) => u.username.toLowerCase() === uname.toLowerCase())) {
      throw httpError(400, 'Username already exists');
    }
    const newUser = {
      id: db.users.length + 1,
      username: uname,
      email: body.email || `${uname}@mysteryroom.local`,
      password: body.password,
      role: 'PLAYER'
    };
    db.users.push(newUser);
    saveDb(db);
    return {
      token: `netlify-demo-jwt-${newUser.id}`,
      id: newUser.id,
      username: newUser.username,
      email: newUser.email,
      role: newUser.role
    };
  }

  // 3. CASES LIST
  if (method === 'get' && url === '/api/cases') {
    return SEED_CASES.map((c) => {
      const userInvs = db.investigations.filter((i) => i.username === username && i.caseId === c.id);
      const inProgress = userInvs.find((i) => i.status === 'IN_PROGRESS');
      const completed = userInvs.find((i) => i.status === 'COMPLETED');
      const latest = inProgress || completed || null;
      return {
        id: c.id,
        caseNumber: c.caseNumber,
        title: c.title,
        description: c.description,
        difficulty: c.difficulty,
        playerStatus: inProgress ? 'IN_PROGRESS' : completed ? 'COMPLETED' : 'NOT_STARTED',
        activeInvestigationId: inProgress ? inProgress.id : null,
        latestInvestigationId: latest ? latest.id : null
      };
    });
  }

  // 4. CASE DETAILS
  const caseMatch = url.match(/^\/api\/cases\/(\d+)$/);
  if (method === 'get' && caseMatch) {
    const c = SEED_CASES.find((x) => x.id === Number(caseMatch[1]));
    if (!c) throw httpError(404, 'Case not found');
    return c;
  }

  // 5. START OR RESUME INVESTIGATION
  const startMatch = url.match(/^\/api\/investigations\/start\/(\d+)$/);
  if (method === 'post' && startMatch) {
    const caseId = Number(startMatch[1]);
    const caseObj = SEED_CASES.find((c) => c.id === caseId);
    if (!caseObj) throw httpError(404, 'Mystery case not found');

    let inv = db.investigations.find(
      (i) => i.username === username && i.caseId === caseId && i.status === 'IN_PROGRESS'
    );
    if (!inv) {
      inv = {
        id: db.nextInvId++,
        caseId,
        username,
        status: 'IN_PROGRESS',
        visitedLocationIds: [],
        discoveredEvidenceIds: [],
        solvedPuzzleIds: [],
        startedAt: new Date().toISOString(),
        completedAt: null,
        accusation: null
      };
      db.investigations.push(inv);
      saveDb(db);
    }
    return buildDashboard(inv, caseObj);
  }

  // 6. MY HISTORY
  if (method === 'get' && url === '/api/investigations/my') {
    return db.investigations
      .filter((i) => i.username === username)
      .sort((a, b) => new Date(b.startedAt) - new Date(a.startedAt))
      .map((inv) => {
        const c = SEED_CASES.find((x) => x.id === inv.caseId);
        return {
          investigationId: inv.id,
          caseId: c.id,
          caseNumber: c.caseNumber,
          caseTitle: c.title,
          difficulty: c.difficulty,
          status: inv.status,
          score: inv.accusation ? inv.accusation.score : null,
          isCulpritCorrect: inv.accusation ? inv.accusation.isCulpritCorrect : null,
          startedAt: inv.startedAt,
          completedAt: inv.completedAt
        };
      });
  }

  // 7. GET DASHBOARD
  const dashMatch = url.match(/^\/api\/investigations\/(\d+)$/);
  if (method === 'get' && dashMatch) {
    const inv = db.investigations.find((i) => i.id === Number(dashMatch[1]));
    if (!inv) throw httpError(404, 'Investigation not found');
    const c = SEED_CASES.find((x) => x.id === inv.caseId);
    return buildDashboard(inv, c);
  }

  // 8. INVESTIGATE LOCATION
  const locMatch = url.match(/^\/api\/investigations\/(\d+)\/locations\/(\d+)\/investigate$/);
  if (method === 'post' && locMatch) {
    const inv = db.investigations.find((i) => i.id === Number(locMatch[1]));
    const locId = Number(locMatch[2]);
    if (!inv) throw httpError(404, 'Investigation not found');
    const c = SEED_CASES.find((x) => x.id === inv.caseId);
    const loc = c.locations.find((l) => l.id === locId);
    if (!loc) throw httpError(404, 'Location not found');

    if (!inv.visitedLocationIds.includes(locId)) inv.visitedLocationIds.push(locId);

    const newlyDiscovered = c.evidence.filter(
      (e) => e.locationId === locId && e.lockedByPuzzleId === null && !inv.discoveredEvidenceIds.includes(e.id)
    );
    newlyDiscovered.forEach((e) => inv.discoveredEvidenceIds.push(e.id));
    saveDb(db);

    return {
      locationId: loc.id,
      locationName: loc.name,
      newlyDiscoveredEvidence: newlyDiscovered,
      message:
        newlyDiscovered.length > 0
          ? `Discovered ${newlyDiscovered.length} new clue(s) at ${loc.name}!`
          : 'Area thoroughly searched. No additional unlocked clues found.'
    };
  }

  // 9. SOLVE PUZZLE
  const puzMatch = url.match(/^\/api\/investigations\/(\d+)\/puzzles\/(\d+)\/solve$/);
  if (method === 'post' && puzMatch) {
    const inv = db.investigations.find((i) => i.id === Number(puzMatch[1]));
    const puzId = Number(puzMatch[2]);
    if (!inv) throw httpError(404, 'Investigation not found');
    const c = SEED_CASES.find((x) => x.id === inv.caseId);
    const puz = c.puzzles.find((p) => p.id === puzId);
    if (!puz) throw httpError(404, 'Puzzle not found');

    const submitted = String(body.answer || '').trim().toLowerCase();
    const correct = submitted === puz.answer.toLowerCase();
    if (!correct) {
      return { correct: false, message: 'Incorrect passcode. Inspect scene clues and retry!', unlockedEvidence: [] };
    }

    if (!inv.solvedPuzzleIds.includes(puzId)) inv.solvedPuzzleIds.push(puzId);
    const unlocked = c.evidence.filter((e) => e.lockedByPuzzleId === puzId);
    unlocked.forEach((e) => {
      if (!inv.discoveredEvidenceIds.includes(e.id)) inv.discoveredEvidenceIds.push(e.id);
    });
    saveDb(db);

    return {
      correct: true,
      message: `Cipher cracked! Unlocked ${unlocked.map((u) => u.title).join(', ') || 'classified intelligence'}.`,
      unlockedEvidence: unlocked
    };
  }

  // 10. SUBMIT ACCUSATION
  const accuseMatch = url.match(/^\/api\/investigations\/(\d+)\/accuse$/);
  if (method === 'post' && accuseMatch) {
    const inv = db.investigations.find((i) => i.id === Number(accuseMatch[1]));
    if (!inv) throw httpError(404, 'Investigation not found');
    if (inv.status === 'COMPLETED') throw httpError(400, 'Investigation is already completed.');
    const c = SEED_CASES.find((x) => x.id === inv.caseId);

    const suspectId = Number(body.suspectId);
    const motive = String(body.motive || '').trim();
    const evidenceIds = Array.isArray(body.evidenceIds) ? body.evidenceIds.map(Number) : [];

    const isCulpritCorrect = suspectId === c.culpritSuspectId;
    const isMotiveCorrect = motive.toLowerCase() === c.correctMotive.toLowerCase();

    const keyEv = c.evidence.filter((e) => e.isKey);
    let selectedKey = 0;
    let selectedWrong = 0;
    evidenceIds.forEach((eid) => {
      const ev = c.evidence.find((e) => e.id === eid);
      if (ev && ev.isKey) selectedKey++;
      else selectedWrong++;
    });

    const culpritScore = isCulpritCorrect ? 40 : 0;
    const motiveScore = isMotiveCorrect ? 20 : 0;
    const baseEv = keyEv.length > 0 ? Math.round(Math.min(1, selectedKey / keyEv.length) * 20) : 0;
    const supportingEvidenceScore = Math.max(0, Math.min(20, baseEv - selectedWrong * 2));
    const evidenceDiscoveryScore =
      c.evidence.length > 0 ? Math.min(10, Math.round((inv.discoveredEvidenceIds.length / c.evidence.length) * 10)) : 0;
    const puzzleScore =
      c.puzzles.length > 0 ? Math.min(10, Math.round((inv.solvedPuzzleIds.length / c.puzzles.length) * 10)) : 0;
    const totalScore = Math.min(100, culpritScore + motiveScore + supportingEvidenceScore + evidenceDiscoveryScore + puzzleScore);

    inv.accusation = {
      accusedSuspectId: suspectId,
      motive,
      isCulpritCorrect,
      isMotiveCorrect,
      score: totalScore,
      breakdown: {
        culpritScore,
        motiveScore,
        supportingEvidenceScore,
        evidenceDiscoveryScore,
        puzzleScore,
        totalScore
      },
      submittedAt: new Date().toISOString()
    };
    inv.status = 'COMPLETED';
    inv.completedAt = new Date().toISOString();
    saveDb(db);

    return buildResult(inv, c);
  }

  // 11. GET RESULT
  const resMatch = url.match(/^\/api\/investigations\/(\d+)\/result$/);
  if (method === 'get' && resMatch) {
    const inv = db.investigations.find((i) => i.id === Number(resMatch[1]));
    if (!inv || !inv.accusation) throw httpError(404, 'Result not found');
    const c = SEED_CASES.find((x) => x.id === inv.caseId);
    return buildResult(inv, c);
  }

  throw httpError(404, `Endpoint not found: ${url}`);
}
