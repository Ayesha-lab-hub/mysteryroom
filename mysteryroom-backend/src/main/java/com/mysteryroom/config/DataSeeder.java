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

        if (caseRepository.count() > 0) {
            return;
        }

        // 1. Create Case #001
        MysteryCase mysteryCase = new MysteryCase();
        mysteryCase.setCaseNumber("CASE #001");
        mysteryCase.setTitle("The Missing Prototype");
        mysteryCase.setDescription(
            "On Friday night, final-year software engineering student Ayesha Malik's groundbreaking prototype " +
            "'SmartAttend'—stored on a secure encrypted USB drive—mysteriously vanished from Computer Lab 3. " +
            "With university demo day just around the corner, campus security is stumped. " +
            "Investigate the crime scenes, interrogate the suspects, crack digital passwords, and unmask the real thief!"
        );
        mysteryCase.setDifficulty(Difficulty.EASY);
        mysteryCase.setCorrectMotive("Money / selling to a rival");
        mysteryCase.setCulpritSuspectId(0L); // Temporary placeholder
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
            "Ayesha and I had a heated argument about attribution in our machine learning module last month, but I don't steal! I was studying at the campus café until late.",
            "Claims she was seated in the campus café studying until approximately 21:45 PM."
        );

        hamza = suspectRepository.save(hamza);
        kamran = suspectRepository.save(kamran);
        sana = suspectRepository.save(sana);

        // Update culprit ID
        mysteryCase.setCulpritSuspectId(hamza.getId());
        caseRepository.save(mysteryCase);

        // 3. Locations (4)
        Location lab = new Location(
            mysteryCase,
            "Computer Lab 3",
            "The state-of-the-art software engineering laboratory where SmartAttend was developed. Workstations, whiteboards, and locked server racks line the room."
        );
        Location office = new Location(
            mysteryCase,
            "Faculty Office",
            "Dr. Kamran Shah's departmental office. Filled with reference textbooks, academic project binders, and faculty event invitations."
        );
        Location cafe = new Location(
            mysteryCase,
            "Campus Café",
            "A bustling student café located right across the engineering quad, frequented by students, faculty, and corporate recruiters."
        );
        Location parking = new Location(
            mysteryCase,
            "Parking Area",
            "The faculty and staff parking lot situated directly behind the computer science block, monitored by security gate cameras."
        );

        lab = locationRepository.save(lab);
        office = locationRepository.save(office);
        cafe = locationRepository.save(cafe);
        parking = locationRepository.save(parking);

        // 4. Puzzles (2)
        // Puzzle 1: Drawer PIN (CODE) -> 2409 (from Demo Day whiteboard clue)
        Puzzle puzzle1 = new Puzzle(
            mysteryCase,
            "Lab Desk Drawer PIN",
            PuzzleType.CODE,
            "Hamza's desk in Lab 3 has a digital keycode lock requiring a 4-digit PIN. A handwritten note on the desk says: 'PIN is set to SmartAttend Demo Day (DD/MM)'.",
            "Inspect the whiteboard photo found in Computer Lab 3 to find the exact Demo Day date.",
            "2409"
        );
        puzzle1 = puzzleRepository.save(puzzle1);

        // Puzzle 2: Mailbox Password (PASSWORD) -> falcon2024
        Puzzle puzzle2 = new Puzzle(
            mysteryCase,
            "Workstation Mailbox Password",
            PuzzleType.PASSWORD,
            "The lab workstation terminal requires a password to decrypt incoming external messages. Security hint: '[favorite pet name] + [current year]'.",
            "Examine the whiteboard notes in Computer Lab 3 to find Hamza's pet name, combined with the current year (2024).",
            "falcon2024"
        );
        puzzle2 = puzzleRepository.save(puzzle2);

        // 5. Evidence (8 items)
        // 1. Lab 3 door access log (Lab) -> Key
        Evidence ev1 = new Evidence(
            mysteryCase,
            lab,
            "Lab 3 Electronic Access Log",
            EvidenceType.ACCESS_LOG,
            "Electronic RFID access log for Lab 3 door: Card #4092 registered to Lab Assistant Hamza Raza was swiped for entry at 21:47 PM on Friday. This directly shatters his alibi of having gone home at 6:00 PM.",
            true,
            null
        );

        // 2. Parking CCTV report (Parking Area) -> Key
        Evidence ev2 = new Evidence(
            mysteryCase,
            parking,
            "Parking Area CCTV Footage Report",
            EvidenceType.CCTV,
            "Security camera timestamp 21:58 PM: Hamza Raza's silver sedan is recorded rapidly exiting the campus north gate. A large black hard-shell tech backpack is visible on the front passenger seat.",
            true,
            null
        );

        // 3. Whiteboard photo (Lab) -> Clue for puzzles
        Evidence ev3 = new Evidence(
            mysteryCase,
            lab,
            "Computer Lab 3 Whiteboard",
            EvidenceType.PHOTO,
            "Whiteboard markings in Computer Lab 3: 'SmartAttend Official Demo Day: 24/09'. In the bottom right corner, a cheerful doodle of a bird is labeled: 'Hamza's pet: falcon!'.",
            false,
            null
        );

        // 4. Hidden note (locked by Puzzle 1) -> Key
        Evidence ev4 = new Evidence(
            mysteryCase,
            lab,
            "Encrypted Meeting Note",
            EvidenceType.NOTE,
            "A confidential scribbled note recovered from the unlocked drawer: 'Meet R. from TechNova Solutions at the Campus Café patio, Friday 22:00 PM. Bring the encrypted SmartAttend drive.'",
            true,
            puzzle1
        );

        // 5. Threatening message (Faculty Office) -> Red herring
        Evidence ev5 = new Evidence(
            mysteryCase,
            office,
            "Printed Chat History",
            EvidenceType.MESSAGE,
            "An emotional chat log between Sana Tariq and Ayesha Malik: 'You will regret taking credit for our collaborative neural net module!'. However, department notes show the grading arbitration was fully concluded two weeks ago.",
            false,
            null
        );

        // 6. Café receipt (Campus Café) -> Key
        Evidence ev6 = new Evidence(
            mysteryCase,
            cafe,
            "Campus Café Register Receipt",
            EvidenceType.RECEIPT,
            "Itemized receipt dated Friday 22:10 PM for two premium caramel coffees. Paid via Visa debit ending in 8842, issued to Hamza Raza. Proves Hamza was meeting an associate at the café at 10 PM.",
            true,
            null
        );

        // 7. Faculty dinner invitation and receipt (Faculty Office) -> Confirms Dr. Shah
        Evidence ev7 = new Evidence(
            mysteryCase,
            office,
            "Faculty Banquet Program & Receipt",
            EvidenceType.DOCUMENT,
            "Official University Dean's Annual Dinner booklet and signed catering roll showing Dr. Kamran Shah was seated at the head table continuously from 18:30 PM until 22:30 PM.",
            false,
            null
        );

        // 8. Encrypted email from TechNova (locked by Puzzle 2) -> Key
        Evidence ev8 = new Evidence(
            mysteryCase,
            lab,
            "Confidential TechNova Acquisition Email",
            EvidenceType.DOCUMENT,
            "Decrypted inbox message from recruiting@technova-corp.com: 'Hamza, we reviewed your sample code. Upon physical handover of Ayesha's SmartAttend drive this Friday night, the remaining $15,000 corporate bounty will be wired to your offshore account.'",
            true,
            puzzle2
        );

        evidenceRepository.save(ev1);
        evidenceRepository.save(ev2);
        evidenceRepository.save(ev3);
        evidenceRepository.save(ev4);
        evidenceRepository.save(ev5);
        evidenceRepository.save(ev6);
        evidenceRepository.save(ev7);
        evidenceRepository.save(ev8);
    }
}
