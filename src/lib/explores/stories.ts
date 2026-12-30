import type { Story } from "@/lib/explores/types";

const moonPage = (page: number, text: string, alt: string) => ({
  text,
  alt,
  picture: `moon-${page}`,
  audio: `/audio/moon/${page}.mp3`,
});

export const STORIES: Story[] = [
  {
    slug: "sams-red-cap",
    title: "Sam's Red Cap",
    level: 1,
    text: "Sam finds a cap, but it is much too big. Can Dad help?",
    ages: "Ages 3–6",
    pages: [
      { text: "Sam finds a red cap. It is Dad's cap." },
      { text: "Sam puts it on. The cap is big!" },
      { text: "The cap slips over his eyes. “Dad! I cannot see!”" },
      { text: "Dad lifts the cap. Then he gets Sam's own little cap." },
      { text: "The little cap fits. Sam grins. “This cap is for me!”" },
    ],
    words: [
      { word: "cap", meaning: "a soft hat" },
      { word: "fits", meaning: "is the right size" },
    ],
    questions: [
      {
        type: "choice",
        prompt: "What does Sam find?",
        options: [{ text: "A red cap" }, { text: "A red cup" }, { text: "A black bag" }],
        answer: 0,
        explain: "The first page says, “Sam finds a red cap.”",
      },
      {
        type: "choice",
        prompt: "Why can Sam not see?",
        options: [
          { text: "The cap slips over his eyes." },
          { text: "The room is dark." },
          { text: "He closes his eyes." },
        ],
        answer: 0,
        explain: "Dad's big cap slips over Sam's eyes.",
      },
      {
        type: "choice",
        prompt: "What does Dad give Sam?",
        options: [{ text: "His own little cap" }, { text: "A big coat" }, { text: "A new book" }],
        answer: 0,
        explain: "Sam's own little cap is just the right size.",
      },
    ],
  },
  {
    slug: "the-hen-and-the-egg",
    title: "The Hen and the Egg",
    level: 1,
    text: "A hen hears a little tap. What is happening to her egg?",
    ages: "Ages 3–6",
    pages: [
      { text: "A hen sits on an egg. She keeps the egg warm." },
      { text: "“Cluck!” says the hen. “I hear a tap!”" },
      { text: "Tap, tap, tap! The egg has a little crack." },
      { text: "A chick pops out. It is soft and yellow." },
      { text: "The hen sits close to her chick. The little chick is safe." },
    ],
    words: [
      { word: "crack", meaning: "a narrow line where something has split" },
      { word: "safe", meaning: "away from harm" },
    ],
    questions: [
      {
        type: "choice",
        prompt: "What does the hen sit on?",
        options: [{ text: "An egg" }, { text: "A mat" }, { text: "A log" }],
        answer: 0,
        explain: "The hen sits on her egg and keeps it warm.",
      },
      {
        type: "choice",
        prompt: "What sound does the hen hear?",
        options: [
          { text: "Tap, tap, tap" },
          { text: "Moo, moo, moo" },
          { text: "Tick, tick, tick" },
        ],
        answer: 0,
        explain: "The chick taps inside the egg.",
      },
      {
        type: "choice",
        prompt: "What comes out of the egg?",
        options: [{ text: "A chick" }, { text: "A duck" }, { text: "A frog" }],
        answer: 0,
        explain: "A soft, yellow chick pops out.",
      },
    ],
  },
  {
    slug: "the-dog-and-the-frog",
    title: "The Dog and the Frog",
    level: 1,
    text: "A dog follows a little frog. Where will the frog hop next?",
    ages: "Ages 3–6",
    pages: [
      { text: "A dog sees a frog on a log." },
      { text: "The frog hops off. The dog runs after it." },
      { text: "The frog hops into a pot. The dog looks in." },
      { text: "The frog hops out. The dog wags its tail." },
      { text: "They sit in the sun. The dog and the frog are pals." },
    ],
    words: [
      { word: "hops", meaning: "jumps with both feet together" },
      { word: "pals", meaning: "friends" },
    ],
    questions: [
      {
        type: "choice",
        prompt: "Where is the frog at the start?",
        options: [{ text: "On a log" }, { text: "In a box" }, { text: "On a bed" }],
        answer: 0,
        explain: "The dog sees the frog on a log.",
      },
      {
        type: "choice",
        prompt: "Where does the frog hop?",
        options: [{ text: "Into a pot" }, { text: "Into a bag" }, { text: "Under a bus" }],
        answer: 0,
        explain: "The dog looks into the pot to see the frog.",
      },
      {
        type: "choice",
        prompt: "What do the dog and frog do at the end?",
        options: [
          { text: "Sit in the sun" },
          { text: "Run in the rain" },
          { text: "Dig in the mud" },
        ],
        answer: 0,
        explain: "The two pals sit in the sun together.",
      },
    ],
  },
  {
    slug: "the-moon-in-the-bucket",
    title: "The Moon in the Bucket",
    level: 2,
    text: "Kemi finds the moon in her bucket. Can she keep it?",
    ages: "Ages 5–9",
    video: "the-moon-in-the-bucket",
    pages: [
      moonPage(
        1,
        "Kemi lived in a small house on a hill. Every night, she looked up at the big, bright moon.",
        "Kemi stands on her front step, looking up at a full moon",
      ),
      moonPage(
        2,
        "One night, Kemi went to get her bucket. She looked in. “Oh!” she said. “The moon is in my bucket!”",
        "Kemi looks with delight at the moon shining in a bucket of water",
      ),
      moonPage(
        3,
        "Kemi grinned. “You can stay with me,” she said. She put a lid on top so the moon could not get out.",
        "Kemi puts a round lid on the bucket",
      ),
      moonPage(
        4,
        "In the morning, Kemi ran to the bucket. She lifted the lid. There was just water. The moon had gone!",
        "In the sunshine, Kemi looks into a bucket of plain water",
      ),
      moonPage(
        5,
        "Kemi sat on the step. A tear ran down her cheek. “I lost the moon,” she told Grandma.",
        "Kemi sits sadly on the step while Grandma comes to the door",
      ),
      moonPage(
        6,
        "Grandma gave her a hug. “Let us wait for night,” she said. “Then look up, and look down.”",
        "Grandma hugs Kemi on the front step",
      ),
      moonPage(
        7,
        "That night, the moon was back. It was up in the sky. It was down in the bucket, too! “The water is like a mirror,” said Grandma.",
        "Grandma points to the moon's reflection in the bucket",
      ),
      moonPage(
        8,
        "So Kemi filled six bowls and set them in a row. Her friends came to look. “A moon for you, and you, and you!” said Kemi. Now there was a moon for everyone.",
        "Kemi and three friends look at the moon shining in six bowls of water",
      ),
    ],
    words: [
      { word: "bright", meaning: "full of light" },
      { word: "grinned", meaning: "gave a big smile" },
      { word: "lifted", meaning: "moved something up" },
      { word: "mirror", meaning: "a shiny glass that shows you what is in front of it" },
    ],
    questions: [
      {
        type: "choice",
        prompt: "What did Kemi see in her bucket?",
        options: [{ text: "the moon" }, { text: "a fish" }, { text: "a star" }],
        answer: 0,
        explain: "She said, “The moon is in my bucket!”",
      },
      {
        type: "choice",
        prompt: "Why did Kemi put a lid on the bucket?",
        options: [
          { text: "to keep the moon in" },
          { text: "to keep the rain out" },
          { text: "to hide it from Grandma" },
        ],
        answer: 0,
        explain: "She wanted the moon to stay with her.",
      },
      {
        type: "choice",
        prompt: "Kemi grinned. What does “grinned” mean?",
        options: [{ text: "gave a big smile" }, { text: "began to cry" }, { text: "ran away" }],
        answer: 0,
        explain: "To grin is to give a big smile.",
      },
      {
        type: "choice",
        prompt: "What was really in the bucket?",
        options: [
          { text: "water that showed the moon like a mirror" },
          { text: "a small yellow ball" },
          { text: "the real moon" },
        ],
        answer: 0,
        explain: "Grandma said, “The water is like a mirror.”",
      },
      {
        type: "choice",
        prompt: "What does the end of the story tell us about Kemi?",
        options: [
          { text: "She likes to share." },
          { text: "She is afraid of the dark." },
          { text: "She does not like the moon." },
        ],
        answer: 0,
        explain: "She made a moon for each of her friends.",
      },
      {
        type: "build",
        prompt: "Put the story in order. What came first?",
        parts: ["Kemi saw the moon.", "The moon had gone.", "Kemi shared the moon."],
        joins: "sentence",
        explain: "That is the beginning, the middle and the end.",
      },
    ],
  },
  {
    slug: "minas-market-map",
    title: "Mina's Market Map",
    level: 2,
    text: "Mina's map blows away in the busy market. Her careful eyes come to the rescue.",
    ages: "Ages 6–9",
    pages: [
      { text: "Mina loved to draw maps. She drew one of the busy market for her grandmother." },
      { text: "At the market, Mina and Grandma looked for a basket of sweet oranges." },
      {
        text: "A gust of wind lifted the map from Mina's hand. It landed beside a stack of green mangoes.",
      },
      { text: "Mina did not panic. She looked for the tall red gate she had drawn." },
      {
        text: "“The fruit stalls are this way,” she said. Grandma followed her past the pots and brightly coloured cloth.",
      },
      { text: "They found the oranges. The seller smiled and gave them a ripe one to share." },
      {
        text: "Grandma said, “Your map helped us, but your careful eyes helped us even more.” Mina was proud of both.",
      },
    ],
    words: [
      { word: "gust", meaning: "a sudden, strong rush of wind" },
      { word: "panic", meaning: "to become so worried that you cannot think clearly" },
      { word: "ripe", meaning: "ready to eat" },
    ],
    questions: [
      {
        type: "choice",
        prompt: "What did Mina draw for Grandma?",
        options: [
          { text: "A map of the market" },
          { text: "A basket of oranges" },
          { text: "A picture of a mango" },
        ],
        answer: 0,
        explain: "Mina drew a map to help Grandma around the market.",
      },
      {
        type: "choice",
        prompt: "Where did the map land?",
        options: [
          { text: "Beside a stack of green mangoes" },
          { text: "Behind the tall red gate" },
          { text: "Under a basket of oranges" },
        ],
        answer: 0,
        explain: "The wind carried the map to the mangoes.",
      },
      {
        type: "choice",
        prompt: "How did Mina find the fruit stalls?",
        options: [
          { text: "She looked for the tall red gate." },
          { text: "She asked the seller to find her." },
          { text: "She followed a little dog." },
        ],
        answer: 0,
        explain: "Mina used the gate she remembered drawing as a landmark.",
      },
      {
        type: "choice",
        prompt: "What does “a gust of wind” mean?",
        options: [
          { text: "A sudden, strong rush of wind" },
          { text: "A soft wind that blows all day" },
          { text: "A cloud full of rain" },
        ],
        answer: 0,
        explain: "A gust is a short, strong rush of air.",
      },
    ],
  },
  {
    slug: "the-garden-behind-the-wall",
    title: "The Garden Behind the Wall",
    level: 2,
    text: "Dara finds a dry, forgotten garden and discovers what a little care can do.",
    ages: "Ages 6–9",
    pages: [
      { text: "Behind an old wall, Dara found a garden full of dry plants." },
      {
        text: "A silver key hung beside the gate. Dara asked her neighbour, Mr Okafor, if she could look inside.",
      },
      { text: "The soil was hard, and the watering can was empty." },
      {
        text: "Dara carried water from the tap. Mr Okafor showed her how to loosen the soil without hurting the roots.",
      },
      { text: "Every morning for a week, they pulled weeds and watched for new shoots." },
      { text: "Soon, green leaves appeared. Bees visited the yellow flowers." },
      {
        text: "Dara made a sign: “A little care helps a garden grow.” Then she planted one more seed.",
      },
    ],
    words: [
      { word: "loosen", meaning: "to make something less tight or hard" },
      { word: "roots", meaning: "the parts of a plant that grow under the soil" },
      { word: "shoots", meaning: "new stems or leaves growing from a plant" },
    ],
    questions: [
      {
        type: "choice",
        prompt: "Who gave Dara permission to enter the garden?",
        options: [{ text: "Mr Okafor" }, { text: "Her teacher" }, { text: "The gardener" }],
        answer: 0,
        explain: "Dara asked her neighbour, Mr Okafor, before looking inside.",
      },
      {
        type: "choice",
        prompt: "What was wrong with the soil?",
        options: [
          { text: "It was hard." },
          { text: "It was full of water." },
          { text: "It was covered in snow." },
        ],
        answer: 0,
        explain: "Dara and Mr Okafor loosened the hard soil.",
      },
      {
        type: "choice",
        prompt: "What showed that the plants were growing again?",
        options: [
          { text: "Green leaves appeared." },
          { text: "The watering can filled itself." },
          { text: "The wall fell down." },
        ],
        answer: 0,
        explain: "New green leaves were a sign of growth.",
      },
      {
        type: "choice",
        prompt: "What is the main lesson of the story?",
        options: [
          { text: "Patient care can help living things grow." },
          { text: "Gardens grow best without any help." },
          { text: "Only adults can look after plants." },
        ],
        answer: 0,
        explain: "Dara's regular care helped the dry garden become healthy again.",
      },
    ],
  },
  {
    slug: "the-library-across-the-river",
    title: "The Library Across the River",
    level: 3,
    text: "A closed bridge leaves a reading club without new books, until Zuri thinks of another way to share stories.",
    ages: "Ages 9–14",
    pages: [
      {
        text: "In the town of Nandu, the library stood on the far side of the river. Zuri loved its books, but the bridge had been closed for repairs.",
      },
      {
        text: "Her little brother, Ela, was disappointed. “Our reading club has no new stories,” he said.",
      },
      {
        text: "Zuri looked at the books on her own shelf. She had read them many times, but Ela had not.",
      },
      {
        text: "She wrapped six books in a cloth and carried them to the reading club. “Today, we can share what we already have,” she told the children.",
      },
      {
        text: "Each child chose a book and promised to bring another next week. Zuri made a simple list so everyone could see which books were available.",
      },
      {
        text: "When the bridge reopened, the children visited the library together. They returned their borrowed books and chose new ones.",
      },
      {
        text: "The librarian admired their list. “You have started a library of your own,” she said.",
      },
      {
        text: "Zuri smiled. The bridge had been useful, but sharing had kept their reading club moving.",
      },
    ],
    words: [
      { word: "disappointed", meaning: "sad because something you hoped for did not happen" },
      { word: "available", meaning: "ready for someone to use" },
      { word: "admired", meaning: "looked at with approval or respect" },
    ],
    questions: [
      {
        type: "choice",
        prompt: "Why could the children not reach the library?",
        options: [
          { text: "The bridge was closed for repairs." },
          { text: "The library had moved away." },
          { text: "The river had dried up." },
        ],
        answer: 0,
        explain: "The library was across the river, and the bridge was closed.",
      },
      {
        type: "choice",
        prompt: "How did Zuri solve the reading club's problem?",
        options: [
          { text: "She brought her own books and organised a book swap." },
          { text: "She asked everyone to stop reading." },
          { text: "She built a new bridge by herself." },
        ],
        answer: 0,
        explain: "Zuri shared books and invited each child to bring another the next week.",
      },
      {
        type: "choice",
        prompt: "Why did Zuri make a list?",
        options: [
          { text: "So everyone could see which books were available" },
          { text: "So the librarian would close the library" },
          { text: "So Ela could learn to draw" },
        ],
        answer: 0,
        explain: "The list helped the children keep track of the books they could borrow.",
      },
      {
        type: "choice",
        prompt: "What does the story suggest about sharing?",
        options: [
          { text: "Sharing can help a group keep learning even when plans change." },
          { text: "Sharing is useful only when a library is open." },
          { text: "Old books are always better than new books." },
        ],
        answer: 0,
        explain: "Sharing kept the reading club active while the bridge was closed.",
      },
    ],
  },
  {
    slug: "the-night-the-lights-went-out",
    title: "The Night the Lights Went Out",
    level: 3,
    text: "A power cut interrupts Amara's reading, but a shared story brings her neighbours together.",
    ages: "Ages 9–14",
    pages: [
      { text: "During a storm, the lights went out in Amara's apartment building." },
      { text: "At first, Amara felt annoyed. She had planned to finish a chapter of her book." },
      {
        text: "Her neighbour, Mr Chen, knocked with a battery lamp and asked whether anyone needed light.",
      },
      {
        text: "Amara carried the lamp to Mrs Dlamini on the third floor, who was trying to find candles.",
      },
      {
        text: "Soon neighbours gathered in the hallway. Someone brought a torch; someone else shared a board game.",
      },
      {
        text: "Amara read aloud by lamplight. The younger children listened as she made each character speak in a different voice.",
      },
      { text: "When the lights returned, nobody moved at once. They wanted to hear the ending." },
      {
        text: "Amara finished the chapter. She realised that a story could make an inconvenient evening feel like an adventure.",
      },
    ],
    words: [
      { word: "annoyed", meaning: "slightly angry or bothered" },
      { word: "character", meaning: "a person in a story" },
      { word: "inconvenient", meaning: "causing trouble or interrupting what you wanted to do" },
    ],
    questions: [
      {
        type: "choice",
        prompt: "Why was Amara annoyed at first?",
        options: [
          { text: "The power cut interrupted her reading." },
          { text: "She had lost her library card." },
          { text: "Her neighbours were making too much noise." },
        ],
        answer: 0,
        explain: "Amara had planned to finish a chapter when the lights went out.",
      },
      {
        type: "choice",
        prompt: "How did Amara help Mrs Dlamini?",
        options: [
          { text: "She carried a battery lamp to her." },
          { text: "She repaired the building's lights." },
          { text: "She lent her a board game." },
        ],
        answer: 0,
        explain: "Amara took Mr Chen's lamp to the third floor.",
      },
      {
        type: "choice",
        prompt: "Why did nobody move when the lights returned?",
        options: [
          { text: "They wanted to hear the ending." },
          { text: "They could not find the door." },
          { text: "The storm was still too loud." },
        ],
        answer: 0,
        explain: "Everyone was listening to Amara's story and wanted to know how it ended.",
      },
      {
        type: "choice",
        prompt: "What does “inconvenient” mean in the last sentence?",
        options: [
          { text: "Interrupting what you wanted to do" },
          { text: "Full of bright light" },
          { text: "Easy to forget" },
        ],
        answer: 0,
        explain: "The power cut was inconvenient because it interrupted Amara's plans.",
      },
    ],
  },
  {
    slug: "the-question-in-the-notebook",
    title: "The Question in the Notebook",
    level: 3,
    text: "Aisha investigates why her shadow changes size and discovers that one good answer can lead to another question.",
    ages: "Ages 9–14",
    pages: [
      {
        text: "Aisha kept a notebook for questions that puzzled her. One page asked, “Why does my shadow change size?”",
      },
      {
        text: "At eight in the morning, her shadow stretched across the playground. At noon, it huddled close to her shoes.",
      },
      {
        text: "Aisha guessed that the sun was moving, but her teacher asked her to test the idea.",
      },
      {
        text: "She placed a stick in the ground and marked the end of its shadow at different times.",
      },
      {
        text: "By afternoon, the marks formed a curve. Aisha drew diagrams and noticed that the shadow was longest when the sun was low.",
      },
      {
        text: "She wrote an explanation in her notebook: the sun's position in the sky changed the direction and length of the shadow.",
      },
      { text: "Then she added a new question: “Would the marks look the same in another season?”" },
      {
        text: "Her teacher smiled. A good answer had not ended Aisha's curiosity; it had given her somewhere new to begin.",
      },
    ],
    words: [
      { word: "puzzled", meaning: "confused her and made her want to understand" },
      { word: "explanation", meaning: "a statement that makes something clear" },
      { word: "curiosity", meaning: "a desire to learn or know more" },
    ],
    questions: [
      {
        type: "choice",
        prompt: "What question did Aisha write in her notebook?",
        options: [
          { text: "Why does my shadow change size?" },
          { text: "Why does the playground get wet?" },
          { text: "Why do sticks grow leaves?" },
        ],
        answer: 0,
        explain: "Aisha wanted to understand why her shadow changed size.",
      },
      {
        type: "choice",
        prompt: "How did Aisha test her idea?",
        options: [
          { text: "She marked the end of a stick's shadow at different times." },
          { text: "She measured her shoes every morning." },
          { text: "She drew the same diagram again and again." },
        ],
        answer: 0,
        explain: "The marks let Aisha compare the shadow's position and length through the day.",
      },
      {
        type: "choice",
        prompt: "When was the stick's shadow longest?",
        options: [
          { text: "When the sun was low" },
          { text: "When the sun was highest" },
          { text: "When the playground was empty" },
        ],
        answer: 0,
        explain: "Aisha noticed that a low sun made a long shadow.",
      },
      {
        type: "choice",
        prompt: "What does the ending show about Aisha?",
        options: [
          { text: "She stays curious after finding an answer." },
          { text: "She no longer wants to ask questions." },
          { text: "She thinks every question has the same answer." },
        ],
        answer: 0,
        explain: "Aisha's answer led her to ask a new question about another season.",
      },
    ],
  },
];
