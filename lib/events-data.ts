export interface EventDetail {
  id: string;
  title: string;
  type: "technical" | "non-technical";
  tagline: string;
  description: string;
  teamSize: string;
  venue: string;
  rules: string[];
  icon: string;
}

export const events: EventDetail[] = [
  {
    id: "paper-presentation",
    title: "Paper Presentation",
    type: "technical",
    tagline:
      "Present your innovative ideas and research findings with clarity and confidence.",
    description:
      "Showcase your research prowess and presentation skills. Present groundbreaking ideas on core technology topics and captivate the judges with your knowledge.",
    teamSize: "2 Members",
    venue: "D Block - Room No: 208",
    rules: [
      "Topic: Core technology related.",
      "No of slides: Maximum 12.",
      "Maximum 5 minutes to present the paper.",
      "Plain PPT presentation is required (No Animation).",
      "PPT to be sent to the mail id: ctechppt2k26@gmail.com",
    ],
    icon: "FileText",
  },
  {
    id: "debugging",
    title: "Debugging",
    type: "technical",
    tagline:
      "Find and fix bugs like a pro. Test your logical thinking and coding skills.",
    description:
      "Put your debugging skills to the ultimate test. Identify errors in code snippets across multiple programming languages and fix them within the time limit.",
    teamSize: "1 Member",
    venue: "D Block - Lab 3",
    rules: [
      "Individual participation only.",
      "Languages: C, C++, Java, Python.",
      "Time limit: 45 minutes.",
      "3 rounds of increasing difficulty.",
      "No external resources or mobile phones allowed.",
    ],
    icon: "Bug",
  },
  {
    id: "web-designing",
    title: "Web Designing",
    type: "technical",
    tagline:
      "Design stunning web pages and showcase your creative front-end skills.",
    description:
      "Create beautiful and functional web pages using HTML, CSS, and JavaScript. Demonstrate your design thinking and coding abilities in a timed challenge.",
    teamSize: "2 Members",
    venue: "D Block - Lab 2",
    rules: [
      "Team of 2 members allowed.",
      "Technologies: HTML, CSS, JavaScript only.",
      "Time limit: 90 minutes.",
      "Topic will be given on the spot.",
      "Pre-built templates are not allowed.",
      "Judged on creativity, responsiveness, and functionality.",
    ],
    icon: "Globe",
  },
  {
    id: "dance",
    title: "Dance",
    type: "non-technical",
    tagline:
      "Express yourself through the art of movement and rhythm on the grand stage.",
    description:
      "Hit the stage with your best moves! Whether its solo, duo, or group, bring your energy and passion to the dance floor and mesmerize the audience.",
    teamSize: "1-6 Members",
    venue: "Main Auditorium",
    rules: [
      "Solo, duo, and group entries accepted.",
      "Time limit: 3-5 minutes per performance.",
      "Song must be submitted 1 day prior.",
      "Vulgarity and obscene gestures are strictly prohibited.",
      "Props are allowed but must be self-arranged.",
      "Judged on choreography, expression, and synchronization.",
    ],
    icon: "Music",
  },
  {
    id: "solo-singing",
    title: "Solo Singing",
    type: "non-technical",
    tagline:
      "Let your voice be heard. Sing your heart out and win the crowd over.",
    description:
      "Showcase your vocal talent in this solo singing competition. Perform your favorite songs and let your voice captivate the judges and audience alike.",
    teamSize: "1 Member",
    venue: "Main Auditorium",
    rules: [
      "Individual participation only.",
      "Time limit: 3-4 minutes per performance.",
      "Any language is accepted.",
      "Karaoke track allowed (bring on pen drive).",
      "Use of musical instruments is permitted.",
      "Judged on pitch, rhythm, expression, and stage presence.",
    ],
    icon: "Mic",
  },
  {
    id: "quiz",
    title: "Quiz",
    type: "non-technical",
    tagline:
      "Test your knowledge across domains. From tech to pop culture, show what you know.",
    description:
      "A rapid-fire quiz competition covering technology, science, general knowledge, current affairs, and pop culture. Form a team and battle your way to the top!",
    teamSize: "2 Members",
    venue: "D Block - Room No: 301",
    rules: [
      "Team of 2 members.",
      "3 rounds: Written, Buzzer, and Rapid Fire.",
      "No electronic devices allowed.",
      "Decision of the quiz master is final.",
      "Topics: Technology, Science, GK, Current Affairs, Pop Culture.",
    ],
    icon: "Brain",
  },
];

export const technicalEvents = events.filter((e) => e.type === "technical");
export const nonTechnicalEvents = events.filter((e) => e.type === "non-technical");
