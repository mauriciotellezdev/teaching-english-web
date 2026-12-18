# English Learning Platform — Product Requirements Document

**Version:** 0.6 — Implementation Starting Draft  
**Status:** Ready for agent-led implementation planning  
**Product type:** Mobile-first, instructor-led English learning web application

---

# 1. Product Overview

## 1.1 Purpose

Build a free-to-host, lightweight web application that supports instructor-led English instruction for Spanish-speaking students, primarily in Mexico.

The application provides a shared environment where an instructor can organize students into fixed classes, prepare and publish instructional material, coordinate reading participation, and track student progress.

A class may contain one student or multiple students. The same application, interfaces, workflows, and data model support both individual tutoring and group instruction.

Instruction takes place primarily through WhatsApp voice or video calls. The web application provides reading material, vocabulary, pronunciation guidance, grammar explanations, comprehension exercises, and lesson history.

## 1.2 Core Principles

- **Free hosting:** Use permanent free-tier infrastructure wherever possible. Avoid paid services and recurring operating costs.
- **One unified system:** Individual tutoring and group instruction use the same application, interfaces, and workflows.
- **Fixed class membership:** Each student belongs to one regular class. Class membership is expected to remain stable.
- **Flexible attendance:** The instructor determines which class members participate in each session.
- **Shared instructional material:** All present students in a class work from the same lesson.
- **Level consistency:** Students in a class should normally be at the same instructional level. A one-level difference is acceptable; larger differences trigger an instructor warning.
- **Instructor control:** The instructor controls lesson publication, attendance, completion, and individual student progression.
- **Gradual progression:** Lessons build on previously introduced vocabulary, grammar, and reading skills.
- **Practical English:** Prioritize useful, everyday American English.
- **Human evaluation:** The instructor evaluates pronunciation, reading ability, comprehension, and progress.
- **No AI inference in the deployed application:** Instructional content is prepared externally and uploaded to the platform.
- **E-reader experience:** The student interface should resemble a simple digital book or e-reader, not a conventional feature-heavy website.

---

# 2. Users and Roles

## 2.1 Instructor

The instructor manages the instructional environment.

The instructor can:

- Create and manage student accounts.
- Create and manage fixed classes.
- Assign each student to one regular class.
- Select students when starting a session.
- Mark students present or absent.
- View student levels and lesson histories.
- Prepare and publish lessons.
- Select or automatically determine the next lesson based on shared class history and student levels.
- Generate and copy a direct session link to share through WhatsApp.
- Start and manage sessions.
- Select which student reads aloud.
- Change the currently selected reader.
- Receive notifications when students log in or out during an active session.
- Preview instructional material.
- Set and change individual student levels.
- Mark lessons completed for students.

## 2.2 Student

A student can:

- Log in using their first name and four-digit access code.
- Log out independently.
- Enter an active session directly through a link shared by the instructor.
- View the current lesson assigned to their active session.
- Read instructional material on a mobile device.
- View vocabulary, pronunciation guidance, grammar explanations, and comprehension questions.
- See the roster of students participating in their current session.
- See which student the instructor has selected to read aloud.
- Independently log in and review previously completed lessons.
- Browse their own completed lesson history.
- Switch between light and dark themes.

Students cannot independently access new lessons, skip ahead, or mark lessons completed.

---

# 3. Class and Session Model

## 3.1 One Unified System

There is no separate individual tutoring system and group-class system.

The application uses one unified class, session, and instructional interface.

A class may have one student or multiple students. The same interface and functionality apply regardless of the number of participants.

Examples:

- A class with one student is individual tutoring.
- A class with three students is group instruction.
- A class with six students is group instruction.

The number of students does not change the underlying application behavior.

## 3.2 Fixed Class Membership

Each student belongs to one regular class.

Class membership represents the student's normal instructional grouping and is expected to remain stable.

The instructor can:

- Create a class.
- Name a class.
- Assign students to a class.
- Move students between classes when necessary.
- View all students belonging to a class.
- View each student's individual instructional level.

A student cannot belong to multiple regular classes simultaneously.

## 3.3 Session Participant Selection

Not every class member must participate in every session.

When starting a session, the instructor can select one or more students from the class roster.

This allows the instructor to:

- Conduct individual tutoring with one student.
- Conduct group instruction with several students.
- Select only students who are available.
- Exclude unavailable students without changing their regular class membership.

The selected students become the participants in that session.

The session participant list is temporary and does not change regular class membership.

## 3.4 Attendance

The instructor marks attendance before beginning instruction.

Each selected student can be marked:

- Present.
- Absent.

Absent students remain members of their regular class.

Absent students must not receive a lesson-completion record merely because other class members attended.

Attendance is stored as part of the session history.

## 3.5 Instructional Levels

Each student has an individual instructional level.

The instructor is responsible for setting and maintaining each student's level.

There is no separate fixed instructional level assigned to the class.

The instructional level of a lesson selected for a class is determined by the individual levels of its members and their shared learning history.

When selecting students for a session:

- Students should normally be at the same level.
- A student may be one level ahead of another participant.
- A student more than one level ahead of another participant triggers a warning.
- The instructor may proceed after receiving the warning.
- The system must not silently prevent the instructor from proceeding.

The instructor is responsible for maintaining appropriate class membership.

## 3.6 Shared Learning History

Because class membership is fixed, students in a class should generally progress through the same instructional material.

The system maintains a shared class learning history based on lessons completed by the class.

Each student also retains their individual lesson history.

These records serve different purposes:

**Class learning history:**
- Identifies lessons previously completed by the class.
- Provides the basis for selecting the next shared lesson.
- Helps ensure that all class members follow the same curriculum sequence.

**Individual student history:**
- Records which lessons each student personally attended and completed.
- Supports independent lesson review.
- Preserves a student's progress if they are absent from a session.

A student who is absent does not receive a completion record, even though the class's shared lesson history advances.

When determining the next lesson, the system considers both the shared class history and individual student progress. The instructor can review the proposed lesson before publishing it.

The application should identify students who have missed a class lesson so the instructor can decide whether they need to catch up. It must not automatically mark missed lessons completed.

## 3.7 Lesson Selection for a Class

Lessons are prepared and published into the application before the instructional session begins.

When preparing a session, the instructor can:

1. Manually select the lesson to be taught.
2. Use the application's suggested or automatically preselected next lesson.

Automatic selection is based on:

- The class's shared completed-lesson history.
- The individual levels of the class members.
- The instructional level and prerequisites of available lessons.
- The need to maintain a consistent learning sequence.
- Relevant individual progress, including missed lessons.

This is deterministic application logic using stored lesson and progress data. It does not require AI inference.

The instructor remains in control and can change the selected lesson before publishing it.

The system should avoid selecting a lesson that assumes students have completed prerequisite material they have not covered.

## 3.8 Shared Lesson Display

When the instructor publishes a lesson:

- All present participants see the same lesson.
- The lesson is displayed on each student's own device.
- The instructor sees the same instructional content.
- The application keeps participants synchronized around the current lesson.

Students silently follow along while the instructor selects individual students to read aloud.

## 3.9 Reading Participation

The instructor can select any present student as the current reader.

The selected student sees a clear Spanish instruction indicating that it is their turn to read aloud.

Other students see a Spanish instruction telling them to follow along silently in their heads while the selected student reads.

Suggested messages:

**Selected reader:**

"Es tu turno de leer en voz alta."

**Other participants:**

"Sigue la lectura en tu mente mientras tu compañero lee en voz alta."

The instructor can change the selected reader at any time.

The selected reader should be visually highlighted in the roster so that all participants can see who is reading.

When the instructor changes the reader, the instructions and roster update across all participating devices.

For a session containing only one student, that student is the only available reader.

## 3.10 Live Student Roster

The instructor interface displays the current session roster.

The roster indicates:

- Which students were selected for the session.
- Which students are present.
- Which students are absent.
- Which students are currently connected.
- Which student is currently selected to read aloud.

The student interface includes an accessible floating button, popout, or toggle that opens the current session roster.

Students can see:

- The names of participating classmates.
- Which student is currently selected to read aloud.

The selected reader should be visually prominent using a simple highlight or similar indicator.

The roster is shared session information, not a separate classroom application.

## 3.11 Student Login and Logout During Sessions

Students can log in and log out independently.

When a student logs out while their class session is still active and the instructor remains connected:

- The application detects the logout or departure.
- The instructor receives a non-blocking notification.
- The student's session presence is updated.
- The student remains a member of the regular class.
- The student's attendance and completion records are not automatically changed simply because they logged out.

The instructor can see the updated participant status.

The system should distinguish between:

- A student who was marked absent before the session.
- A student who attended and subsequently logged out.
- A student who is temporarily disconnected.

## 3.12 Session Synchronization

The application synchronizes the following events across participating devices:

- Student joins session.
- Student logs out or leaves session.
- Student connection is lost or restored.
- Instructor changes attendance status.
- Instructor publishes a lesson.
- Instructor changes the current lesson before or during a session.
- Instructor selects a reader.
- Instructor changes the selected reader.
- Instructor ends the session.

The implementation should use lightweight real-time synchronization rather than requiring students to refresh the page.

## 3.13 Instructor Disconnection

If the instructor disconnects, closes the browser, or temporarily loses their connection while a session is active, the session should not immediately disappear for students.

Students should continue seeing the current lesson.

The application should display a small, non-blocking toast notification when appropriate, such as:

"El instructor se ha desconectado. Espera un momento."

The notification must not cover the reading material or prevent students from interacting with the lesson.

If the instructor reconnects, the session should resume with its existing lesson and participant state.

The application should distinguish temporary disconnection from an explicitly ended session.

---

# 4. Educational Methodology

## 4.1 Target Audience

The application is designed primarily for Spanish-speaking students in Mexico who want to learn practical English.

Students may have:

- Little or no prior English knowledge.
- Some vocabulary knowledge.
- Basic reading ability.
- Some familiarity with English grammar but limited speaking or reading proficiency.

The curriculum must accommodate beginners while providing a path toward increasingly natural and fluent English.

## 4.2 Instructional Approach

The instructor uses structured reading material to teach English.

A typical lesson can include:

1. Reading material.
2. Vocabulary.
3. Pronunciation guidance.
4. Word origins and linguistic roots, where relevant.
5. Grammar explanations.
6. Reading comprehension questions.

The instructor listens to students read aloud during a WhatsApp call and corrects pronunciation in real time.

The application provides the instructional material. It does not need to listen to, analyze, or evaluate student speech.

## 4.3 Pronunciation Guidance

Pronunciation should be represented using familiar Spanish spelling conventions rather than the International Phonetic Alphabet.

Examples:

| English | Approximate Spanish pronunciation |
|---|---|
| Two | TU |
| Cat | KAT |
| House | JAUS |

These are practical approximations, not exact phonetic equivalencies.

Instruction should address common pronunciation difficulties for Spanish speakers, including:

- Final consonants, especially final S.
- Third-person singular verb endings, such as walks, asks, and runs.
- Initial vowel insertion before English S-consonant clusters, such as pronouncing school as "eschool" or student as "estudent".
- English vowel sounds that do not have direct Spanish equivalents.
- Differences between English spelling and pronunciation.

## 4.4 Vocabulary and Etymology

Vocabulary entries should prioritize practical, commonly used American English.

Where relevant, instructional material may explain:

- Spanish and Latin roots.
- French-derived vocabulary.
- Germanic and Old English origins.
- Old Norse influences.
- Cognates and related words.
- Why spelling and pronunciation differ.

Etymological information must be accurate. The system should not invent relationships between words simply because they look or sound similar.

---

# 5. Curriculum and Levels

## 5.1 General Progression

Students begin at Level 1.

The instructor controls all level advancement. The application must never automatically promote a student.

The curriculum progresses from individual words to sentences, predictable beginner reading, practical passages, and increasingly natural English.

For the initial implementation, student placement uses three broad levels:

- Level 1 — Beginner.
- Level 2 — Intermediate.
- Level 3 — Advanced.

These labels are used when creating a student. The detailed curriculum boundaries within each level remain open for further definition.

## 5.2 Level 1 — Beginner

This level is intended for students with little or no English proficiency.

It must not assume that students can already read short English stories.

### Stage A: Individual Vocabulary

Introduce individual words with:

- English spelling.
- Spanish meaning.
- Spanish-based pronunciation guide.

Examples:

- Cat
- Dog
- Ball
- House
- Red
- Blue
- Big
- Small

Vocabulary images are not required for Version 1.

### Stage B: Simple Sentences

Introduce very short sentences using familiar vocabulary.

Examples:

- The cat is big.
- The dog is red.
- I see a ball.
- The cat can run.
- The dog can jump.

The purpose is to teach students to recognize and understand basic English sentence structures.

### Stage C: Predictable Beginner Reading

Introduce short, repetitive, predictable reading passages.

These should use:

- Very simple vocabulary.
- Repeated words and sentence patterns.
- Predictable structures.
- Simple rhythm and repetition.
- Gradually increasing sentence variety.

The pedagogical inspiration is the accessibility and repetition found in beginner readers and Dr. Seuss-style teaching techniques.

This is an instructional approach, not permission to reproduce copyrighted text.

## 5.3 Level 2 — Intermediate

This level introduces short situational reading passages.

Passages should describe familiar, everyday situations.

Examples include:

- Going to a market.
- Buying food.
- Visiting a store.
- Meeting a friend.
- Going to a restaurant.
- Describing family activities.

A passage should use controlled vocabulary and relatively simple sentence structures.

Example:

"On Saturday, Rose goes to the farmers market with her friend Ana. The market is in the park. There are many stands with fresh food. Rose wants to buy tomatoes and corn."

Lessons introduce:

- Short reading passages.
- Everyday vocabulary.
- Basic sentence construction.
- Simple subject and verb relationships.
- Reading comprehension questions.

## 5.4 Level 3 — Advanced

This level progressively introduces:

- More vocabulary.
- Longer passages.
- More varied sentence structures.
- Subject/verb agreement.
- Singular and plural nouns.
- Singular and plural verb forms.
- Third-person singular verb endings.
- Contractions.
- Questions and negative statements.
- More complex grammar.
- More natural conversational English.

The exact level boundaries and progression will be refined as the curriculum is developed.

## 5.5 Vocabulary Accumulation

Previously introduced vocabulary should remain part of the student's learning history.

Advancing to a new level does not mean starting over.

New instructional content should build on previously introduced vocabulary and concepts.

The external content-production system should be able to retrieve a student's previous lesson history so it can:

- Avoid unnecessary repetition.
- Reuse familiar vocabulary in new contexts.
- Introduce new vocabulary gradually.
- Build on previously introduced grammar.
- Expand the student's reading ability over time.

---

# 6. Lesson Structure and Content

## 6.1 Lesson Components

A lesson should support the following structured content components.

### A. Reading Passage

A passage appropriate to the students' instructional levels.

### B. Vocabulary

Each vocabulary entry may contain:

- English word or phrase.
- Spanish meaning or explanation.
- Spanish-based pronunciation approximation.
- Part of speech, where useful.
- Related words or cognates.
- Etymology or linguistic root, where relevant.

### C. Grammar

A grammar explanation or instructional section.

Examples:

- Subject and verb agreement.
- Singular and plural.
- Third-person singular S.
- Sentence construction.
- Contractions.

### D. Comprehension Questions

Questions whose answers can be found in the reading passage.

The student should locate the relevant information in the text.

The instructor may ask these questions verbally and discuss the answers with the student.

The application does not need automated grading.

## 6.2 Structured Content

Lessons must be stored as structured data rather than only as a large, undifferentiated HTML document.

This allows the application to display lesson components consistently and allows the external content-production system to create and update lessons through an API.

The exact content schema will be defined during implementation planning.

---

# 7. Lesson Preparation and Delivery

## 7.1 Lessons Prepared Before Sessions

Instructional content is created and uploaded before the class session begins.

The instructor does not need to generate lesson content during an active session.

When preparing a session, the instructor can select an existing lesson or use the system's next-lesson selection logic.

The instructor reviews and confirms the lesson before it is published to students.

## 7.2 Lesson Selection

The application provides a way to determine the next appropriate lesson for a class.

The selection process uses:

- Shared class lesson history.
- Individual student levels.
- Lesson level and prerequisites.
- Previously completed instructional material.
- Individual catch-up requirements.

The instructor can accept the suggestion or select a different lesson.

This functionality must work without AI inference.

## 7.3 Instructor-Controlled Delivery

The instructor determines when a lesson is delivered.

Students do not independently choose the next lesson.

The instructor starts a session and publishes the prepared lesson when instruction is ready to begin.

All present participants receive the same lesson.

## 7.4 Typical Instructional Workflow

1. Instructor opens the application.
2. Instructor selects an existing class.
3. Instructor selects one or more students for the session.
4. Instructor marks attendance.
5. Application checks selected students' individual levels and warns about differences greater than one level.
6. Instructor selects or confirms the next lesson.
7. Instructor starts the session.
8. Application provides a direct session link that the instructor can copy.
9. Instructor shares the link in the class WhatsApp group.
10. Instructor and students connect through WhatsApp voice or video.
11. Students click the link and enter the application.
12. Students who are not authenticated are prompted to log in.
13. After successful login, each student is redirected automatically to the original session and lesson.
14. Students see the same published lesson on their phones.
15. Instructor selects a student to read aloud.
16. The selected student sees the Spanish instruction to read aloud.
17. Other students see the Spanish instruction to follow along silently.
18. Instructor corrects pronunciation and provides instruction through WhatsApp.
19. Instructor selects another student when appropriate.
20. Instructor discusses vocabulary, grammar, and comprehension.
21. Instructor marks the lesson completed for the students who attended.
22. Instructor ends the session.

For a session with one student, the same workflow applies, with that student being the only reader.

## 7.5 WhatsApp Integration

WhatsApp is the communication channel for voice and video instruction.

The application does not need to integrate directly with WhatsApp.

The instructor shares the session URL manually through the WhatsApp group.

The application does not require:

- Audio or video calling.
- Microphone access.
- Speech recognition.
- Speech-to-text.
- Automated pronunciation evaluation.
- Audio recording.
- Audio analysis.

## 7.6 Direct Session Link

Each active instructional session must have a direct URL that the instructor can copy and share with students through WhatsApp.

The link is an entry point into the session, not an authentication credential.

### Instructor workflow

- The instructor can copy the session URL when preparing or starting a session.
- The instructor shares the URL in the class WhatsApp group.
- The URL identifies the intended active session and its published lesson.

### Student workflow

1. Student clicks the link in WhatsApp.
2. If already authenticated, the application takes the student directly into the linked active session and lesson.
3. If not authenticated, the application displays the student login screen.
4. After successful authentication, the application automatically redirects the student to the original session URL.
5. The student sees the current lesson without navigating through menus or selecting a class.
6. The student appears in the session roster as connected.

### Link behavior

- Preserve the intended session destination through the login process.
- Require authentication before granting access to session content.
- Verify that the authenticated student is eligible to participate in the linked session.
- Do not allow the link to grant access to future or unpublished lessons.
- Do not treat possession of the link as proof of identity or authorization.
- If the session has ended or the link is invalid, display an appropriate message.
- If the student is not an eligible participant, explain that they cannot enter that session.
- The link must work when opened from WhatsApp on a mobile browser.
- The link should be difficult to guess; use an opaque session identifier or token rather than sequential database IDs.

The instructor can generate or copy the link again while the session is active.

---

# 8. Student Interface

## 8.1 Design Philosophy

The student interface should resemble an e-reader or digital book rather than a conventional website.

The design should be monochrome, using black and white as its primary visual language.

The interface should avoid:

- Bright accent colors.
- Decorative gradients.
- Unnecessary animations.
- Excessive borders and cards.
- Busy dashboards.
- Distracting visual elements.
- Conventional website styling that competes with the reading material.

The goal is to make reading the central activity.

## 8.2 Light and Dark Themes

Students must be able to switch between:

- Light theme: dark text on a light background.
- Dark theme: light text on a dark background.

The theme should affect the entire reading interface consistently.

The student's preference should persist across sessions and logins.

The instructor interface should support the same theme choices.

## 8.3 Typography and Layout

Requirements:

- Clean, highly readable typography.
- Comfortable text size.
- Generous line spacing.
- Appropriate line length for phone screens.
- Generous spacing between instructional sections.
- Minimal navigation.
- Responsive layout.
- Fast loading.
- Clear separation between lesson components.

The reading experience should feel closer to an electronic book than a feature-heavy web application.

## 8.4 Student Login

Student login requires:

- First name.
- Four-digit access code.

No email address or complicated password is required for student accounts.

The instructor must be able to retrieve a student's access code in clear text and provide it if the student forgets it.

## 8.5 Independent Login and Logout

Students can log in and log out independently of the instructor.

When an active session is underway, the application updates the instructor's session roster when a student logs in or logs out.

Students should not need the instructor to initiate a login merely to review completed lessons.

## 8.6 Active Session Display

When participating in an active session, the student sees the lesson currently published by the instructor.

The lesson should display its components in a logical instructional order:

1. Reading passage.
2. Vocabulary.
3. Pronunciation guidance.
4. Etymology, where relevant.
5. Grammar.
6. Comprehension questions.

The layout should make it easy to read along while listening to the instructor and other students.

## 8.7 Reading Instructions

The application displays different instructions depending on the student's reader status.

If selected:

"Es tu turno de leer en voz alta."

If not selected:

"Sigue la lectura en tu mente mientras tu compañero lee en voz alta."

These messages update whenever the instructor changes the selected reader.

## 8.8 Class Roster

The student interface includes a floating control or similarly accessible mechanism for opening the current session's roster.

The roster displays participating students and clearly identifies the student currently selected to read aloud.

The roster should not interfere with reading the lesson.

## 8.9 Independent Lesson Review

Students must be able to log in independently and review lessons they have already completed.

Students can:

- Browse their own completed lesson history.
- Browse completed lessons chronologically.
- Open previously completed lessons.
- Review reading passages.
- Review vocabulary.
- Review pronunciation guidance.
- Review grammar explanations.
- Review comprehension questions.

Students cannot use independent review to:

- Access lessons that have not been assigned to them.
- Access future lessons.
- Skip ahead in the curriculum.
- Mark lessons completed themselves.
- Advance their instructional level.

The instructor remains responsible for assigning new material and marking completion.

---

# 9. Instructor Interface

## 9.1 Dashboard

The instructor dashboard should provide access to:

- Classes.
- Student accounts.
- Current sessions.
- Student levels.
- Lesson history.
- Lesson management.

The interface should follow the same monochrome visual design philosophy as the student interface.

## 9.2 Class Management

The instructor can:

- Create a class.
- Name a class.
- Add students.
- Remove students.
- Move students between classes.
- View enrolled students.
- View each student's individual level.
- View the shared lesson history for the class.

Each student belongs to one regular class.

The instructor can select any appropriate combination of students for a session, independently of whether all members of their regular class are available.

## 9.3 Session Management

Before starting a session, the instructor can:

- Select one or more students.
- Mark attendance.
- See student instructional levels.
- Receive a warning about participants more than one level ahead of other participants.
- Select or confirm the next lesson.
- Start the session.
- Copy the direct session URL to share through WhatsApp.

During a session, the instructor can:

- View the session roster.
- See participating students.
- See student login/logout and connection status.
- Copy the session URL again.
- Publish the prepared lesson.
- Select the current reader.
- Change the current reader.
- Mark the lesson completed for participating students.
- End the session.

## 9.4 Student Management

The instructor can view:

- First name.
- Four-digit access code.
- Current instructional level.
- Regular class membership.
- Lesson history.
- Assigned lesson count.
- Completed lesson count.
- Most recent lesson.

The instructor can:

- Create student accounts.
- Edit student information.
- Retrieve access codes.
- Change student levels.
- Assign students to classes.
- Move students between classes.

## 9.5 Individual Level Management

The instructor is responsible for setting each student's individual level.

Changing an individual student's level does not automatically change any other student's level.

The application does not automatically advance students.

## 9.6 Lesson Preview and Completion

The instructor can preview instructional material before publishing it.

After instruction, the instructor explicitly marks the lesson completed for the students who attended.

Opening or viewing a lesson does not automatically count as completion.

---

# 10. External Content Production and REST API

## 10.1 Separation of Responsibilities

The deployed application does not generate lessons or call AI models.

Instructional content is created by a separate, locally operated content-production system.

That system may use local models, external model providers, or different agent frameworks. Those choices are independent of the deployed application.

The local system is responsible for:

- Reviewing class lesson history.
- Reviewing individual student lesson history.
- Reviewing student levels.
- Reviewing previously introduced vocabulary and grammar.
- Creating new instructional material.
- Avoiding unnecessary repetition.
- Progressively increasing difficulty.
- Producing structured lesson content.
- Uploading lessons through the application's REST API.

The hosted application is responsible for:

- Storing lesson content.
- Managing students and classes.
- Managing levels.
- Maintaining shared class learning history.
- Maintaining individual student learning history.
- Selecting or suggesting the next appropriate lesson.
- Delivering lessons.
- Managing sessions.
- Tracking attendance and completion.
- Providing relevant history to authorized content-production clients.

There must be no runtime dependency on AI inference, AI APIs, model hosting, or local model availability.

## 10.2 REST API Requirements

The application must expose an authenticated REST/JSON API for the external content-production system.

The API must support operations such as:

### Retrieve Student Information

Retrieve:

- Student identifier.
- Student name.
- Current individual level.
- Regular class membership.
- Relevant instructional metadata.

### Retrieve Class Information

Retrieve:

- Class identifier.
- Class name.
- Class members.
- Individual student levels.
- Shared class learning history.
- Relevant lesson metadata.

### Retrieve Student Learning History

Retrieve:

- Previously assigned lessons.
- Completed lessons.
- Previously introduced vocabulary.
- Previously introduced grammar concepts.
- Relevant lesson content.

### Retrieve Class Learning History

Retrieve:

- Lessons completed by the class.
- Lessons assigned to the class.
- Relevant progression information.

### Create and Upload Lessons

The external system must be able to upload structured lesson content.

### Update Lessons

The external system should be able to update existing lesson content where permitted.

### Retrieve Lessons

The external system should be able to retrieve existing lesson content when needed.

The exact endpoint definitions, authentication mechanism, payload schemas, and permissions will be established during implementation planning.

## 10.3 Content Independence

The application must not be tied to a particular model, provider, agent, or content-generation framework.

Changing the local content-production stack must not require changes to the student-facing application.

---

# 11. Authentication

## 11.1 Student Authentication

Student login uses:

- First name.
- Four-digit access code.

The instructor can retrieve the access code in clear text.

Student authentication should remain intentionally simple.

Students must be able to log out independently.

## 11.2 Instructor Authentication

Instructor authentication uses a conventional secure password-based login.

Requirements:

- Passwords must be stored using an appropriate secure password-hashing mechanism.
- Authentication must use encrypted transport.
- Instructor sessions must be managed securely.
- The instructor must be able to log in using their credentials.

Email-based login links, magic links, and email-based authentication workflows are not required.

---

# 12. Data Model — Conceptual Entities

The following entities are expected. Exact database tables and relationships will be defined during implementation planning.

## 12.1 Users

Represents authenticated users and role information.

## 12.2 Students

Stores:

- First name.
- Four-digit access code.
- Current individual level.
- Regular class membership.
- Account status.

## 12.3 Classes

Represents a student's regular instructional grouping.

Includes:

- Class name.
- Instructor.
- Student membership.
- Status.

A class may have one or multiple enrolled students.

There is no separate class instructional-level field.

## 12.4 Class Membership

Associates each student with their one regular class.

A student cannot simultaneously belong to multiple regular classes.

## 12.5 Levels

Defines curriculum levels and their instructional progression.

## 12.6 Lessons

Stores structured instructional content.

Includes:

- Lesson title.
- Level.
- Reading passage.
- Vocabulary.
- Pronunciation guidance.
- Etymology.
- Grammar.
- Comprehension questions.
- Prerequisites or progression metadata.
- Content metadata.

## 12.7 Class Lesson History

Records lessons completed by the class.

This provides the shared progression used to select subsequent instructional material.

## 12.8 Lesson Assignments

Associates lessons with instructional sessions or the appropriate class assignment records.

Records which students were assigned the lesson and when.

## 12.9 Individual Lesson Progress

Records student-level lesson history and completion.

Completion is explicitly marked by the instructor.

For a shared session, the lesson is recorded for each present student individually.

Absent students do not receive completion records.

## 12.10 Class Sessions

Represents an instructional meeting.

Includes:

- Instructor.
- Class.
- Selected participants.
- Attendance.
- Current lesson.
- Current reader.
- Session status.
- Start and end timestamps.
- Session link identifier or token.

A session may contain one or multiple students.

## 12.11 Session Participants

Tracks which students were selected for a session and their attendance and connection status.

## 12.12 User Preferences

Stores individual interface preferences, including:

- Light or dark theme.

---

# 13. Technical Architecture and Hosting Requirements

## 13.1 Primary Objective: Free Hosting

The application must be designed to operate entirely on permanent free-tier hosting and services wherever practical.

The user's operating margins are extremely limited. Recurring hosting expenses should not be assumed acceptable.

The expected usage is a single instructor with a relatively small student roster. The system should be designed around this modest workload rather than infrastructure intended for large commercial platforms.

## 13.2 Free-Tier Requirements

Selected services must:

- Have a permanent free tier rather than a temporary free trial.
- Avoid expiring databases or temporary storage.
- Avoid automatic deletion of data merely because a trial period ends.
- Provide persistent storage within the free allowance.
- Support the expected small application workload without requiring a paid plan.
- Avoid mandatory paid add-ons for core application functionality.
- Have documented usage limits that can accommodate the expected workload.

The architecture should not depend on promotional credits or introductory free periods.

The application should remain portable enough that a provider's pricing or free-tier changes do not require a complete rewrite.

Free-tier limits and provider terms must be verified when selecting the final services. No external provider can guarantee that its free offering will remain unchanged forever.

## 13.3 Preliminary Technology Stack

| Component | Preferred technology | Purpose |
|---|---|---|
| Frontend | React | Student and instructor interfaces |
| Frontend hosting | Vercel free tier or Cloudflare Pages | Static frontend hosting |
| Backend/API | Cloudflare Workers | Application API and business logic |
| Database | Cloudflare D1 | Persistent relational data |
| Real-time coordination | Cloudflare Durable Objects, if available within free usage | Session state and synchronization |
| Content integration | REST/JSON API | External lesson creation and retrieval |

These are preferred technologies, not yet locked implementation decisions.

The final selection must prioritize permanent free availability, persistence, and compatibility with the expected workload.

## 13.4 Database Requirements

The database must be persistent.

The application must not use temporary databases or storage that expires after a trial period.

The database must support:

- Student accounts.
- Instructor accounts.
- Classes and memberships.
- Individual levels.
- Lessons.
- Shared class learning history.
- Individual lesson history.
- Session records.
- Attendance.
- Completion records.
- User preferences.

Cloudflare D1 is the preferred initial database candidate.

## 13.5 Backend

Cloudflare Workers is the preferred backend/API candidate.

The backend should handle:

- Authentication.
- Student and instructor operations.
- Class management.
- Lesson management.
- Lesson selection logic.
- Attendance and completion.
- REST API operations.
- Session coordination.
- Session-link resolution and authorization.

## 13.6 Frontend

React is the preferred frontend framework.

The frontend should be a responsive web application that works well on desktop and mobile browsers.

The student interface must prioritize the e-reader experience.

Vercel is a possible hosting choice for the React frontend, with Cloudflare Pages as an alternative.

The final hosting decision should be based on free-tier limits and operational simplicity.

## 13.7 Real-Time Coordination

The application needs lightweight real-time synchronization for class sessions.

The implementation must support:

- Participant presence.
- Student login/logout notifications.
- Attendance state.
- Current lesson state.
- Current reader selection.
- Session status.
- Instructor disconnection and reconnection.

Cloudflare Durable Objects are one possible fit for coordinating session state, while D1 can store persistent records.

The final implementation must remain within the selected free-tier allowances under expected usage.

## 13.8 No AI Infrastructure

No AI model hosting, inference service, vector database, or AI API integration is required by the deployed application.

---

# 14. Functional Requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Support instructor and student roles. | Must |
| FR-02 | Allow student login using first name and four-digit access code. | Must |
| FR-03 | Allow instructors to retrieve student access codes in clear text. | Must |
| FR-04 | Allow students to log out independently. | Must |
| FR-05 | Allow instructors to create and manage student accounts. | Must |
| FR-06 | Allow instructors to create and manage regular classes. | Must |
| FR-07 | Each student belongs to one regular class. | Must |
| FR-08 | Support classes containing one or multiple students. | Must |
| FR-09 | Allow instructors to select one or multiple students for an instructional session. | Must |
| FR-10 | Allow instructors to mark selected students present or absent. | Must |
| FR-11 | Maintain individual student levels. | Must |
| FR-12 | Warn the instructor when selected students have a level difference greater than one. | Must |
| FR-13 | Allow the instructor to proceed after a level warning. | Must |
| FR-14 | Maintain shared class lesson history. | Must |
| FR-15 | Maintain individual student lesson history. | Must |
| FR-16 | Select or suggest the next appropriate lesson based on class history and individual levels. | Must |
| FR-17 | Allow instructors to manually select or replace the suggested lesson. | Must |
| FR-18 | Ensure all present participants receive the same lesson. | Must |
| FR-19 | Allow instructors to start and end sessions. | Must |
| FR-20 | Display participating students in a live session roster. | Must |
| FR-21 | Allow instructors to select and change the current reader. | Must |
| FR-22 | Display the current reader to all session participants. | Must |
| FR-23 | Display appropriate Spanish reading instructions to the selected reader and other participants. | Must |
| FR-24 | Provide students with an accessible session roster control. | Must |
| FR-25 | Synchronize participant presence and session state across devices. | Must |
| FR-26 | Notify the instructor when a student logs in or out during an active session. | Must |
| FR-27 | Keep the session and lesson visible during temporary instructor disconnection. | Must |
| FR-28 | Display non-blocking toast notifications for relevant connection events. | Must |
| FR-29 | Allow instructors to publish prepared lessons to a session. | Must |
| FR-30 | Display structured lesson content to students. | Must |
| FR-31 | Support reading passages, vocabulary, pronunciation, etymology, grammar, and comprehension questions. | Must |
| FR-32 | Allow instructors to preview lessons. | Must |
| FR-33 | Allow instructors to set and change individual student levels. | Must |
| FR-34 | Never automatically advance students to another level. | Must |
| FR-35 | Allow instructors to mark lessons completed for participating students. | Must |
| FR-36 | Record shared lessons in each present student's individual history. | Must |
| FR-37 | Record shared lessons in the class's shared learning history. | Must |
| FR-38 | Allow students to independently browse previously completed lessons. | Must |
| FR-39 | Prevent students from independently accessing new or future lessons. | Must |
| FR-40 | Prevent students from marking lessons completed themselves. | Must |
| FR-41 | Support light and dark themes. | Must |
| FR-42 | Persist each user's theme preference. | Must |
| FR-43 | Provide an authenticated REST API for external content production. | Must |
| FR-44 | Allow external systems to retrieve student, class, and lesson history. | Must |
| FR-45 | Allow external systems to create and upload structured lessons. | Must |
| FR-46 | Allow external systems to retrieve and update lessons. | Should |
| FR-47 | Keep AI content generation outside the deployed application. | Must |
| FR-48 | Support mobile-first student lesson display. | Must |
| FR-49 | Provide instructor password-based authentication. | Must |
| FR-50 | Use permanent free-tier infrastructure for core hosting and storage. | Must |
| FR-51 | Generate a direct URL for an instructional session. | Must |
| FR-52 | Allow the instructor to copy the session URL for sharing through WhatsApp. | Must |
| FR-53 | Redirect authenticated students directly to the linked session and lesson. | Must |
| FR-54 | Preserve the intended session destination through student authentication. | Must |
| FR-55 | Require authentication before granting access to a linked session. | Must |
| FR-56 | Add eligible authenticated students to the active session roster when they enter through the link. | Must |
| FR-57 | Handle expired, invalid, or ended sessions with an appropriate message. | Must |
| FR-58 | Verify that a student is eligible to participate in the linked session. | Must |
| FR-59 | Keep session links separate from authentication credentials and enforce authorization server-side. | Must |

---

# 15. Nonfunctional Requirements

## 15.1 Design

- Monochrome black-and-white visual language.
- Minimalist interface.
- E-reader-inspired student experience.
- No unnecessary decorative elements.
- Readability takes priority over visual complexity.
- Light and dark themes.
- Toast notifications must not obscure lesson content.

## 15.2 Performance

- Lessons should load quickly.
- Session changes should synchronize promptly.
- The application should remain lightweight.
- Temporary instructor disconnection should not cause the lesson to disappear.
- The application should function well on ordinary mobile devices and internet connections.

## 15.3 Cost

- Core hosting must use permanent free-tier services.
- No paid AI inference.
- No recurring paid API dependencies.
- No temporary free-trial infrastructure.
- Avoid unnecessary services and infrastructure.

## 15.4 Maintainability

- Keep the application modular.
- Separate lesson content, class management, student management, and session coordination.
- Keep the external content-production API independent of the frontend implementation.
- Avoid provider-specific dependencies where they would make migration unnecessarily difficult.

---

# 16. Version Scope

## Version 1

Version 1 includes:

- Instructor and student authentication.
- Student and class management.
- One regular class per student.
- Flexible session participant selection.
- Attendance marking.
- Individual student levels.
- Level consistency warnings.
- Shared class lesson history.
- Individual student lesson history.
- Lesson selection based on class history and levels.
- Shared instructional sessions.
- Real-time reader selection.
- Student login/logout.
- Instructor login/logout notifications.
- Instructor disconnection notifications and session continuity.
- Direct session links shared through WhatsApp.
- Login redirect back into the intended session.
- Structured instructional content.
- External content-production REST API.
- Instructor-controlled lesson completion.
- Independent student review of completed lessons.
- Light and dark themes.
- Monochrome e-reader-inspired design.
- Free-tier hosting and persistent database.

## Version 2 — Future

The following are intentionally deferred:

- Written homework assignments.
- Student-written homework submissions.
- Instructor homework review and feedback.
- Vocabulary images and other instructional visual material.
- More extensive visual support for beginner vocabulary.

Where Version 2 features require changes to the data model, the Version 1 implementation should avoid unnecessarily restricting future additions. Version 1 does not need to implement these features.

---

# 17. Explicitly Out of Scope

- AI-generated lessons at runtime.
- AI chatbots for students.
- AI speech evaluation.
- Speech recognition.
- Automated pronunciation scoring.
- Audio or video calling.
- WhatsApp API integration.
- Audio recording.
- Automated student advancement.
- Student self-selection of new lessons.
- Separate tutoring and group-class applications.
- Mandatory mixed-level instruction.
- Automated grading of comprehension questions.
- Written homework in Version 1.
- Vocabulary image generation or display in Version 1.
- A vector database or RAG system within the deployed application.
- Paid hosting or paid services required for ordinary Version 1 operation.

---

# 18. Acceptance Criteria

## Scenario A: Individual Tutoring

1. Instructor opens an existing class containing one student.
2. Instructor selects the student.
3. Instructor marks the student present.
4. Instructor selects or confirms the next lesson.
5. Instructor starts a session.
6. Instructor copies the session link and shares it through WhatsApp.
7. Student clicks the link.
8. If necessary, student logs in and is redirected into the session.
9. Student sees the lesson on their phone.
10. Instructor selects the student as the reader.
11. Student sees the Spanish instruction to read aloud.
12. Instructor marks the lesson completed.
13. The lesson appears in the student's individual history and class history.
14. Instructor ends the session.

## Scenario B: Group Instruction

1. Instructor opens an existing class.
2. Instructor selects multiple students.
3. Instructor marks some present and others absent.
4. Absent students remain members of their regular class.
5. Instructor reviews the next lesson selected from shared history and student levels.
6. Instructor starts the session and copies its link.
7. Instructor shares the link in the WhatsApp group.
8. Present students click the link.
9. Students who are not authenticated log in and are redirected to the linked session.
10. Present students appear in the roster.
11. Instructor publishes the lesson.
12. All present students see the same lesson.
13. Instructor selects one student to read.
14. The selected student sees the instruction to read aloud.
15. Other students see the instruction to follow along silently.
16. All students can see who is reading.
17. Instructor selects another student.
18. The selection updates across all participating devices.
19. Instructor marks the lesson completed.
20. The lesson appears in each present student's individual history and in the shared class history.
21. Absent students do not receive individual completion records.

## Scenario C: Level Consistency Warning

1. Instructor selects students at the same level.
2. No warning is displayed.
3. Instructor selects a student one level ahead.
4. The selection is permitted without a greater-than-one-level warning.
5. Instructor selects a student more than one level ahead of another participant.
6. The application displays a warning.
7. Instructor can proceed after acknowledging the warning.

## Scenario D: Independent Student Review

1. Student logs in without an instructor starting a session.
2. Student opens their lesson history.
3. Student browses previously completed lessons.
4. Student selects a completed lesson.
5. Student can review the complete lesson.
6. Student cannot access future lessons.
7. Student cannot select or publish new lessons.
8. Student cannot mark a lesson completed.

## Scenario E: Student Logout During a Session

1. Instructor starts a session.
2. Student logs in and participates.
3. Student logs out while the session remains active.
4. Instructor receives a non-blocking notification.
5. The student's connection status updates in the roster.
6. The student remains in the regular class.
7. The student's attendance and completion history remain accurate.

## Scenario F: Instructor Disconnection

1. Instructor starts a session and publishes a lesson.
2. Instructor temporarily disconnects or closes the browser.
3. Students continue seeing the current lesson.
4. A non-blocking toast notification informs students that the instructor has disconnected.
5. The notification disappears without interrupting the reading experience.
6. Instructor reconnects.
7. The session resumes with the existing lesson and participant state.

## Scenario G: Lesson Selection

1. Instructor opens a class.
2. Application retrieves the class's shared learning history.
3. Application considers individual student levels and lesson prerequisites.
4. Application suggests or preselects the next appropriate lesson.
5. Instructor can accept the suggestion or select a different lesson.
6. The selected lesson is available before the session begins.
7. No AI inference is required.

## Scenario H: Theme Preference

1. Student logs in.
2. Student selects dark theme.
3. The interface changes to dark theme.
4. Student logs out.
5. Student logs in again.
6. The dark theme preference is retained.
7. Student can switch back to light theme.

## Scenario I: External Lesson Upload

1. External content-production system authenticates with the REST API.
2. It retrieves student and class information.
3. It retrieves relevant individual and shared class lesson history.
4. It uploads a structured lesson.
5. The lesson is stored and available for instructor preview.
6. The instructor selects it for a class.
7. Students see the published lesson.

## Scenario J: Manual Level Management

1. Instructor reviews a student's progress.
2. Instructor changes the student's individual level.
3. The new level is recorded.
4. The student's regular class membership remains unchanged unless the instructor changes it.
5. The application does not independently advance the student.

## Scenario K: Direct Session Link and Authentication

1. Instructor starts or prepares an active session.
2. Application provides a session-specific URL.
3. Instructor copies the URL and shares it through WhatsApp.
4. Student opens the URL on a mobile device.
5. An authenticated, eligible student is taken directly to the active session.
6. An unauthenticated student is prompted to log in.
7. After successful login, the student is redirected to the original session.
8. The student sees the session's currently published lesson.
9. The student appears in the session roster.
10. A student who is not eligible for the session cannot enter merely by possessing the URL.
11. An ended or invalid session link displays an appropriate message.

---

# 19. Implementation Notes and Remaining Decisions

The product behavior is sufficiently defined to begin implementation planning and initial development. The agent should make reasonable, documented technical decisions for details not explicitly specified here rather than blocking progress on minor choices.

Important implementation details to settle during development:

1. **Lesson selection:** Prefer automatically preselecting the next lesson in the instructor workflow, while allowing the instructor to review and replace it.
2. **Missed lessons:** Preserve individual incomplete status for absent students and clearly identify missed material so the instructor can decide whether catch-up is necessary.
3. **Session disconnection:** Choose a practical reconnection grace period and make it configurable if useful. Do not end a session immediately on a transient disconnect.
4. **Free-tier verification:** Confirm current free-tier limits and persistence terms for Cloudflare and the chosen frontend host before committing to the deployment.
5. **Lesson prerequisites:** Represent prerequisites and lesson sequence in structured lesson metadata.
6. **Session link lifecycle:** Define how long session links remain valid and ensure ending a session invalidates active-session entry without deleting lesson history.
7. **Session eligibility:** Define the server-side rule for which enrolled students may enter a session. The session link itself must not bypass authentication or authorization.

The agent should preserve the product's central constraints throughout implementation: one unified application, one regular class per student, instructor-controlled instruction and completion, shared lessons for present participants, individual student history, direct WhatsApp session links, no runtime AI, and no required paid hosting.
