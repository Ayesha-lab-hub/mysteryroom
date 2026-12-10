package com.mysteryroom.config;

import com.mysteryroom.entity.*;
import com.mysteryroom.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class DataSeeder implements CommandLineRunner {

    private final MysteryCaseRepository caseRepository;
    private final SuspectRepository suspectRepository;
    private final LocationRepository locationRepository;
    private final PuzzleRepository puzzleRepository;
    private final EvidenceRepository evidenceRepository;
    private final UserRepository userRepository;
    private final org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

    public DataSeeder(MysteryCaseRepository caseRepository,
                      SuspectRepository suspectRepository,
                      LocationRepository locationRepository,
                      PuzzleRepository puzzleRepository,
                      EvidenceRepository evidenceRepository,
                      UserRepository userRepository,
                      org.springframework.security.crypto.password.PasswordEncoder passwordEncoder) {
        this.caseRepository = caseRepository;
        this.suspectRepository = suspectRepository;
        this.locationRepository = locationRepository;
        this.puzzleRepository = puzzleRepository;
        this.evidenceRepository = evidenceRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {
        // Seed default demo user accounts if none exist
        if (userRepository.count() == 0) {
            User demoDetective = new User(
                "detective",
                "detective@mysteryroom.local",
                passwordEncoder.encode("password123"),
                "PLAYER"
            );
            userRepository.save(demoDetective);

            User sherlock = new User(
                "sherlock",
                "sherlock@mysteryroom.local",
                passwordEncoder.encode("password123"),
                "PLAYER"
            );
            userRepository.save(sherlock);
        }

        if (caseRepository.findByCaseNumber("CASE #001").isEmpty()) {
            seedCase001();
        }

        if (caseRepository.findByCaseNumber("CASE #002").isEmpty()) {
            seedCase002();
        }

        if (caseRepository.findByCaseNumber("CASE #003").isEmpty()) {
            seedCase003();
        }
    }

    /**
     * EASY: Small, fast & beginner-friendly (2 Locations, 1 Keypad Mini-Game, 4 Clues)
     */
    private void seedCase001() {
        // 1. Create Case #001
        MysteryCase mysteryCase = new MysteryCase();
        mysteryCase.setCaseNumber("CASE #001");
        mysteryCase.setTitle("The Missing Prototype");
        mysteryCase.setDescription(
            "Quick Case (Easy): Ayesha's encrypted 'SmartAttend' USB vanished from Computer Lab 3. " +
            "Check 2 scenes, crack 1 desk keypad, and expose the thief!"
        );
        mysteryCase.setDifficulty(Difficulty.EASY);
        mysteryCase.setCorrectMotive("Money / selling to a rival");
        mysteryCase.setCulpritSuspectId(0L);
        mysteryCase = caseRepository.save(mysteryCase);

        // 2. Suspects (3)
        Suspect hamza = new Suspect(
            mysteryCase,
            "Hamza Raza",
            "Computer Lab Assistant",
            "Assisted Ayesha with lab server access; had night shift privileges",
            "I checked all the lab workstations before locking up, left at 6 PM sharp, and went straight home to sleep. I had nothing to do with any USB drive.",
            "Claims he was at home sleeping from 6:30 PM onward throughout the entire night."
        );

        Suspect kamran = new Suspect(
            mysteryCase,
            "Dr. Kamran Shah",
            "Senior Professor & Project Supervisor",
            "Supervising Ayesha's final year project; holds master department keys",
            "Ayesha's prototype is revolutionary for our department's accreditation. I was attending the annual faculty dean's dinner at the city center hotel.",
            "Attended the Grand Faculty Dinner between 18:30 and 22:30 with over fifty university staff."
        );

        Suspect sana = new Suspect(
            mysteryCase,
            "Sana Tariq",
            "Final-Year Classmate & Academic Rival",
            "Competitor for the university Valedictorian award and tech incubator grant",
            "Ayesha and I argued last month, but I don't steal! I left the campus café by 21:45 PM.",
            "Claims she was seated in the campus café studying until approximately 21:45 PM."
        );

        hamza = suspectRepository.save(hamza);
        kamran = suspectRepository.save(kamran);
        sana = suspectRepository.save(sana);

        mysteryCase.setCulpritSuspectId(hamza.getId());
        caseRepository.save(mysteryCase);

        // 3. Locations (2 compact scenes for EASY pace)
        Location lab = new Location(
            mysteryCase,
            "Computer Lab 3",
            "Software engineering lab with SmartAttend workstation, RFID door scanner, and Hamza's locked desk."
        );
        Location cafe = new Location(
            mysteryCase,
            "Campus Café",
            "Student café across the quad where a secret late-night buyer handoff occurred."
        );

        lab = locationRepository.save(lab);
        cafe = locationRepository.save(cafe);

        // 4. Puzzles (1 super-easy Keypad PIN -> 2409)
        Puzzle puzzle1 = new Puzzle(
            mysteryCase,
            "Lab Desk Drawer PIN",
            PuzzleType.CODE,
            "Hamza's drawer has a 4-digit keypad lock. Clue: SmartAttend Demo Day date (DD/MM) on the Lab 3 whiteboard!",
            "Check the Computer Lab 3 Whiteboard clue: Demo Day is 24/09 -> enter 2409.",
            "2409"
        );
        puzzle1 = puzzleRepository.save(puzzle1);

        // 5. Evidence (4 focused clues)
        Evidence ev1 = new Evidence(
            mysteryCase,
            lab,
            "Lab 3 Electronic Access Log",
            EvidenceType.ACCESS_LOG,
            "RFID log: Hamza Raza swiped Card #4092 at 21:47 PM — shattering his 6 PM home alibi!",
            true,
            null
        );

        Evidence ev2 = new Evidence(
            mysteryCase,
            lab,
            "Computer Lab 3 Whiteboard",
            EvidenceType.PHOTO,
            "Whiteboard note: 'SmartAttend Official Demo Day: 24/09' (Drawer PIN clue: 2409).",
            false,
            null
        );

        Evidence ev3 = new Evidence(
            mysteryCase,
            cafe,
            "Campus Café Register Receipt",
            EvidenceType.RECEIPT,
            "Friday 22:10 PM receipt for 2 caramel coffees paid with Visa #8842 (Hamza Raza).",
            true,
            null
        );

        Evidence ev4 = new Evidence(
            mysteryCase,
            lab,
            "Confidential TechNova Acquisition Email",
            EvidenceType.DOCUMENT,
            "Decrypted from locked drawer: TechNova offered Hamza a $15,000 bounty to sell Ayesha's USB prototype!",
            true,
            puzzle1
        );

        evidenceRepository.save(ev1);
        evidenceRepository.save(ev2);
        evidenceRepository.save(ev3);
        evidenceRepository.save(ev4);
    }

    /**
     * MEDIUM: Balanced mid-size investigation (3 Locations, 2 Mini-Games, 6 Clues)
     */
    private void seedCase002() {
        MysteryCase c2 = new MysteryCase();
        c2.setCaseNumber("CASE #002");
        c2.setTitle("The Server Vault Blackout");
        c2.setDescription(
            "Medium Case: At 02:00 AM, the central server vault suffered power sabotage and a ransomware attack. " +
            "Explore 3 locations, crack 2 locks, and expose the insider's cover-up!"
        );
        c2.setDifficulty(Difficulty.MEDIUM);
        c2.setCorrectMotive("Cover-up");
        c2.setCulpritSuspectId(0L);
        c2 = caseRepository.save(c2);

        Suspect zayn = new Suspect(
            c2,
            "Zayn Farooq",
            "Senior Network Infrastructure Admin",
            "Supervised datacenter cooling, network routers, and backup power units",
            "I checked all the fiber trunks in the basement before 11 PM, then drove straight home to stream movies on Netflix all night.",
            "Claims he was at his off-campus apartment streaming movies from 11:30 PM until Sunday morning."
        );

        Suspect nadia = new Suspect(
            c2,
            "Prof. Nadia Vance",
            "Cybersecurity Department Head",
            "Designed the server vault firewall; opposed administrative budget cuts",
            "I was in my 4th-floor lab running penetration tests on an isolated loopback sandbox (127.0.0.1).",
            "Claims she was working late in her research lab between midnight and 03:00 AM."
        );

        Suspect bilal = new Suspect(
            c2,
            "Bilal Ahmed",
            "Campus Electrical & Security Specialist",
            "Holds physical master bypass keys to the electrical transformer room",
            "The voltage surge tripped alarms. I rushed down to the backup diesel generator room to reset relays.",
            "Claims he was in the diesel generator room from 01:50 AM to 02:45 AM resetting power feeds."
        );

        zayn = suspectRepository.save(zayn);
        nadia = suspectRepository.save(nadia);
        bilal = suspectRepository.save(bilal);

        c2.setCulpritSuspectId(zayn.getId());
        caseRepository.save(c2);

        // 3 Locations for MEDIUM pace
        Location vault = new Location(
            c2,
            "Main Server Vault",
            "Mainframe chamber running Terminal 2 under flashing red emergency strobe lights."
        );
        Location breaker = new Location(
            c2,
            "High-Voltage Breaker Room",
            "Electrical substation housing Breaker #4 and auxiliary power panels."
        );
        Location basementHub = new Location(
            c2,
            "Basement Network Hub",
            "Subterranean fiber corridor with Zayn's maintenance workbench and equipment locker."
        );

        vault = locationRepository.save(vault);
        breaker = locationRepository.save(breaker);
        basementHub = locationRepository.save(basementHub);

        // 2 Puzzles
        Puzzle p1 = new Puzzle(
            c2,
            "Vault Terminal Port Code",
            PuzzleType.CODE,
            "Mainframe recovery console requires a 4-digit system port code.",
            "Sticky note on Basement workbench says: Default Vault Terminal Port 8044.",
            "8044"
        );
        p1 = puzzleRepository.save(p1);

        Puzzle p2 = new Puzzle(
            c2,
            "Admin Locker Master Cipher",
            PuzzleType.PASSWORD,
            "Zayn's locker passkey format: 'breaker' + [tripped breaker #] + 'blackout'.",
            "Breaker #4 was tripped -> combine 'breaker', '4', and 'blackout' -> breaker4blackout.",
            "breaker4blackout"
        );
        p2 = puzzleRepository.save(p2);

        // 6 Evidence items
        Evidence ev2_1 = new Evidence(
            c2,
            vault,
            "Ransomware Payload Script",
            EvidenceType.DOCUMENT,
            "Memory dump: Malware launched locally at Terminal 2 at 01:58 AM via physical USB keystroke injector.",
            true,
            null
        );

        Evidence ev2_2 = new Evidence(
            c2,
            breaker,
            "Breaker Substation Bypass Log",
            EvidenceType.ACCESS_LOG,
            "Substation log: Breaker #4 switched off at 01:52 AM with Zayn Farooq's admin override card!",
            true,
            null
        );

        Evidence ev2_3 = new Evidence(
            c2,
            basementHub,
            "Hardware Workbench Clue Note",
            EvidenceType.PHOTO,
            "Empty USB injector box with sticky note: 'Default Vault Terminal Port: 8044'.",
            false,
            null
        );

        Evidence ev2_4 = new Evidence(
            c2,
            vault,
            "Audit Log Deletion Script",
            EvidenceType.NOTE,
            "Decrypted from Terminal 2: Script 'purge_audit_records.sh' set to erase academic grade history.",
            true,
            p1
        );

        Evidence ev2_5 = new Evidence(
            c2,
            basementHub,
            "Home ISP Bandwidth Audit",
            EvidenceType.RECEIPT,
            "ISP subpoena for Zayn's apartment: 0 bytes traffic between 23:00 and 04:30 AM (Netflix alibi disproven!).",
            true,
            null
        );

        Evidence ev2_6 = new Evidence(
            c2,
            basementHub,
            "Grade-Tampering Wire Ledger",
            EvidenceType.DOCUMENT,
            "Decrypted from Zayn's locker: $20,000 in bribes to alter grades. Blackout was staged to cover up the trail!",
            true,
            p2
        );

        evidenceRepository.save(ev2_1);
        evidenceRepository.save(ev2_2);
        evidenceRepository.save(ev2_3);
        evidenceRepository.save(ev2_4);
        evidenceRepository.save(ev2_5);
        evidenceRepository.save(ev2_6);
    }

    /**
     * HARD: Multi-stage Master Detective Challenge (5 Locations, 4 Suspects, 3 Ciphers, 10 Clues)
     */
    private void seedCase003() {
        MysteryCase c3 = new MysteryCase();
        c3.setCaseNumber("CASE #003");
        c3.setTitle("Phantom Protocol: Dean's Vault Heist");
        c3.setDescription(
            "Hard Case: At midnight, the Dean's titanium safe was breached, security feeds were looped, " +
            "and encrypted accreditation keys were stolen via a rooftop drone. Search 5 locations, interrogate 4 suspects, and crack 3 chained locks!"
        );
        c3.setDifficulty(Difficulty.HARD);
        c3.setCorrectMotive("Revenge");
        c3.setCulpritSuspectId(0L);
        c3 = caseRepository.save(c3);

        Suspect tariq = new Suspect(
            c3,
            "Tariq Mehmood",
            "Chief Campus Security Officer",
            "Controlled master security matrices; recently passed over for Security Director promotion",
            "I was conducting routine perimeter patrols around the south gate all night. Someone must have cloned Zoya's executive badge.",
            "Claims he patrolled the south perimeter outside the building between 23:30 and 02:30 AM."
        );

        Suspect elena = new Suspect(
            c3,
            "Elena Rostova",
            "Visiting Cryptography Fellow",
            "Audited the Dean's safe firmware last semester",
            "I was lecturing at the late-night AI symposium in the Main Auditorium until 01:30 AM.",
            "Confirmed keynote speaker at Main Auditorium with 80 attendees until 01:30 AM."
        );

        Suspect imran = new Suspect(
            c3,
            "Imran Qureshi",
            "Vice Dean of Finance",
            "Disagreed with the Dean on campus security funding",
            "I left campus at 20:00 PM and signed into my gated residential community before 20:45 PM.",
            "Residential gate biometric scan confirms entry at 20:42 PM with zero exits."
        );

        Suspect zoya = new Suspect(
            c3,
            "Zoya Khan",
            "Dean's Executive Assistant",
            "Carries daily office clearance badge; her badge ID appeared on the door scanner",
            "My badge was stolen from my locker earlier that evening! I never entered the Dean's office at midnight!",
            "Reported her badge missing at 21:15 PM and stayed in the student hostel dorms."
        );

        tariq = suspectRepository.save(tariq);
        elena = suspectRepository.save(elena);
        imran = suspectRepository.save(imran);
        zoya = suspectRepository.save(zoya);

        c3.setCulpritSuspectId(tariq.getId());
        caseRepository.save(c3);

        // 5 Locations for HARD pace
        Location deanOffice = new Location(c3, "Executive Dean's Office", "Top-floor suite containing the breached titanium wall safe and personal shredder.");
        Location secRoom = new Location(c3, "Biometric Security Room", "Central guard station controlling camera loops and RFID cloning diagnostics.");
        Location garage = new Location(c3, "Underground Parking Garage", "Sub-level B2 bay showing tire marks and vehicle gate logs.");
        Location chemWing = new Location(c3, "Chemistry Forensics Wing", "Restricted lab where acid-etched receipts and melted badge molds were dumped.");
        Location helipad = new Location(c3, "Rooftop Helipad", "High-altitude launch pad where an encrypted drone relayed stolen data offsite.");

        deanOffice = locationRepository.save(deanOffice);
        secRoom = locationRepository.save(secRoom);
        garage = locationRepository.save(garage);
        chemWing = locationRepository.save(chemWing);
        helipad = locationRepository.save(helipad);

        // 3 Chained Puzzles
        Puzzle p3_1 = puzzleRepository.save(new Puzzle(
            c3,
            "Security Matrix Override PIN",
            PuzzleType.CODE,
            "Biometric Security Room terminal requires a 4-digit code split across 2 scenes: [Security Room Prefix] + [Chemistry Receipt Suffix].",
            "Combine Security Room alert prefix (73) with Chemistry Wing burned receipt suffix (91) -> 7391.",
            "7391"
        ));

        Puzzle p3_2 = puzzleRepository.save(new Puzzle(
            c3,
            "Drone Relay Decryption Key",
            PuzzleType.PASSWORD,
            "Rooftop drone blackbox requires passkey format: 'phantom' + [Chemistry Suffix] + 'vault'.",
            "Combine 'phantom', '91', and 'vault' -> phantom91vault.",
            "phantom91vault"
        ));

        Puzzle p3_3 = puzzleRepository.save(new Puzzle(
            c3,
            "Dean's Wall Safe Master Code",
            PuzzleType.CODE,
            "Titanium wall safe requires the 4-digit executive vault serial from the Dean's blueprint memo.",
            "Check the Vault Blueprint Memo inside the Executive Dean's Office -> 4058.",
            "4058"
        ));

        // 10 Evidence items
        evidenceRepository.save(new Evidence(c3, secRoom, "Cloned Master Badge Alert", EvidenceType.ACCESS_LOG,
            "Cloning detector pinged Zoya's stolen badge from Guard Terminal #1 (Security Matrix Prefix: 73).", true, null));
        evidenceRepository.save(new Evidence(c3, chemWing, "Burned Acid-Lab Receipt", EvidenceType.RECEIPT,
            "Charred thermal receipt for RFID blank cloner kit. Serial suffix clearly reads: 91.", false, null));
        evidenceRepository.save(new Evidence(c3, deanOffice, "Promotion Rejection Memo", EvidenceType.DOCUMENT,
            "Furious handwritten note by Tariq Mehmood crumpled in bin: 'They promoted an outsider over me after 12 years—they will pay!'", true, null));
        evidenceRepository.save(new Evidence(c3, secRoom, "Guard Console Override Log", EvidenceType.ACCESS_LOG,
            "Unlocked Matrix Log: Camera loop script executed using Chief Security Officer Tariq's biometric thumbprint at 00:04 AM!", true, p3_1));
        evidenceRepository.save(new Evidence(c3, garage, "Garage Gate Tire & Mud Cast", EvidenceType.PHOTO,
            "Security SUV #04 (assigned exclusively to Tariq) exited underground bay at 00:22 AM—NOT patrolling the south gate.", true, null));
        evidenceRepository.save(new Evidence(c3, helipad, "Drone Launch Blackbox", EvidenceType.NOTE,
            "Autonomous drone took off from helipad at 00:18 AM. Signal header: PHANTOM_PROTOCOL_91.", false, null));
        evidenceRepository.save(new Evidence(c3, helipad, "Decrypted Drone Payload", EvidenceType.DOCUMENT,
            "Recovered drone telemetry: Uploaded Dean's accreditation keys to destroy the department's national ranking in revenge!", true, p3_2));
        evidenceRepository.save(new Evidence(c3, deanOffice, "Vault Blueprint Memo", EvidenceType.NOTE,
            "Underneath desk blotter: 'Emergency Titanium Wall Safe Reset PIN: 4058'.", false, null));
        evidenceRepository.save(new Evidence(c3, chemWing, "Elena's Symposium Roll", EvidenceType.DOCUMENT,
            "Signed AI Auditorium attendance ledger confirming Elena Rostova was lecturing live until 01:30 AM.", false, null));
        evidenceRepository.save(new Evidence(c3, deanOffice, "Dean's Internal Audit File", EvidenceType.DOCUMENT,
            "Locked inside safe: Report recommending Tariq Mehmood's dismissal for falsifying security drills—proving his Revenge motive!", true, p3_3));
    }
}
