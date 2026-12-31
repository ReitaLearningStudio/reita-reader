import type { BookTexts } from "@/lib/learning/types";
import { ask, order } from "./ask";

export const TEXTS: BookTexts = {
  "the-sound-collector": {
    text: `When Kunle's cousin Dayo moved from Lagos to Toronto, he took two suitcases, one football and all of Kunle's favourite jokes.

They spoke on the phone every Sunday. At first, Dayo talked about escalators and snow. Then, one evening, he hardly talked at all.

“It's too quiet here,” he said at last. “I can't sleep.”

Kunle lay awake thinking about that. He had never noticed that Lagos was loud. He closed his eyes and listened. A generator hummed next door. A dog argued with another dog. Far away, somebody was selling bread.

In the morning, he borrowed his mother's old phone and became a sound collector.

He recorded rain hammering on the zinc roof. He recorded Auntie Bisi's pepper hissing in hot oil. He stood beside the danfo stop until a conductor sang out, “Yaba, Yaba, Yaba!” He even recorded the hinge on Grandma's gate, which squealed like a small, angry pig.

By Saturday, he had nineteen sounds. He played them to Grandma. She nodded along, smiling at every one. Then she tilted her head.

“It is very good,” she said. “But something is missing.”

“What is it?”

“You will hear it,” said Grandma, “if you stop looking for it.”

Kunle played the sounds again, frowning. Traffic? He had traffic. Birds? He had birds. He was so busy thinking that he walked straight into the washing line, wrapped himself in a wet bedsheet and sat down in a bucket.

Grandma laughed until she had to hold the wall. Kunle tried to be annoyed, but a snort escaped, and then a giggle, and soon he was howling with laughter too.

When he finally stood up, dripping, he noticed the phone. It was still recording.

He sent all twenty sounds to Dayo that night.

On Sunday, the phone rang early. Dayo sounded like himself again. “I listened to them in bed,” he said. “The rain was good. The gate was better. But I played the last one five times.”

“The bucket?” asked Kunle.

“You,” said Dayo. “That's what home sounds like.” Then he cleared his throat. “Now get a pen. I'm sending you snow. You won't believe how it squeaks.”`,
    words: [
      { word: "zinc roof", meaning: "a roof made from thin sheets of metal" },
      { word: "danfo", meaning: "a yellow minibus used as a taxi in Lagos" },
      { word: "tilted", meaning: "leaned to one side" },
      { word: "howling", meaning: "making a long, loud noise" },
    ],
    questions: [
      ask(
        "Why could Dayo not sleep in Toronto?",
        [
          "It was too quiet for him.",
          "It was too cold for him at night.",
          "His bed was too small.",
        ],
        "“It's too quiet here,” he said. He was used to the sounds of Lagos.",
      ),
      ask(
        "When Dayo “hardly talked at all”, how was he probably feeling?",
        ["homesick", "excited", "pleased with himself"],
        "He had stopped sharing news and could not sleep. He was missing home.",
      ),
      ask(
        "What was the missing sound that Grandma noticed?",
        ["Kunle's laughter", "a barking dog", "the traffic"],
        "The twentieth sound was Kunle laughing, and it was the one Dayo played five times.",
      ),
      order(
        [
          "Dayo said it was too quiet.",
          "Kunle recorded nineteen sounds.",
          "Kunle fell into a bucket.",
        ],
        "The bucket gave Kunle his twentieth sound by accident.",
      ),
      ask(
        "What do you predict the cousins will do next?",
        [
          "Keep sharing sounds with each other.",
          "Stop phoning each other on Sundays.",
          "Sell their old phones.",
        ],
        "Dayo is already sending Kunle the sound of snow.",
      ),
    ],
  },
  "lights-out-for-turtles": {
    text: `The first baby turtle came out of the sand at nine o'clock. It was no bigger than Esi's hand.

“Go on,” she whispered. “The sea is that way.”

The turtle lifted its head. Then it turned round and began to paddle, as fast as it could, towards the road.

Esi scooped it up. “Uncle! It's going the wrong way!”

Uncle Kojo, who counted turtles for the wildlife office, sighed. “Hatchlings crawl towards the brightest light,” he said. “For thousands of years, that was the moon on the water. Now it is that.”

He pointed along the beach. The Palm View Hotel blazed like a birthday cake. Beside it shone two cafés and a petrol station.

“There are three more nests,” said Uncle Kojo. “They will hatch tomorrow night. We can't carry every turtle.”

Esi looked at the lights. There were so many of them, and she was only ten.

The next morning, she began with the easy ones. The owner of the first café agreed at once. The second said yes if Esi would draw him a turtle for his menu. The petrol station could not turn off its lamps, but the manager found some cardboard to block the side that faced the sea.

That left the hotel.

“Turn off our lights?” said Mrs Quaye, the manager. “My guests come here for a beautiful evening. They would complain.”

Esi's face grew hot. She wanted to shout that turtles mattered more than guests. Instead, she thought about what Mrs Quaye had said.

“What if it was the most beautiful evening they ever had?” she asked.

At half past eight that night, every guest at the Palm View Hotel was sitting on the sand. Nobody spoke. One by one, the windows went dark. The sign went dark. For a moment, there was nothing at all.

Then the stars came out, more than anyone could remember seeing, and the moon laid a silver path across the water.

The sand began to tremble. A tiny head appeared, and then another, and then hundreds. They did not stop to wonder. They hurried down the beach, straight along the silver path and into the waves.

Mrs Quaye wiped her eyes with the corner of her scarf.

“Same time next year?” she asked.`,
    words: [
      { word: "hatchlings", meaning: "baby animals that have just come out of eggs" },
      { word: "blazed", meaning: "shone very brightly" },
      { word: "tremble", meaning: "shake a little" },
    ],
    questions: [
      ask(
        "Why did the first turtle crawl towards the road?",
        [
          "The lights there were brighter than the moon.",
          "It could smell fresh food cooking at the café.",
          "It was following Esi's uncle.",
        ],
        "Uncle Kojo explains that hatchlings crawl towards the brightest light.",
      ),
      ask(
        "“The hotel blazed like a birthday cake.” What does this tell us?",
        ["It was covered in bright lights.", "It was on fire in the night.", "It smelled sweet."],
        "The writer compares the lights to candles on a cake.",
      ),
      ask(
        "Why did Mrs Quaye say no at first?",
        [
          "She thought her guests would complain.",
          "She did not believe in turtles.",
          "The hotel lights could not ever be switched off.",
        ],
        "She was worried about giving her guests a beautiful evening.",
      ),
      ask(
        "How did Esi change Mrs Quaye's mind?",
        [
          "She showed how the guests would enjoy it too.",
          "She shouted at the guests.",
          "She paid for all of the hotel's lights to be changed.",
        ],
        "Esi listened to Mrs Quaye's worry and found an idea that helped everyone.",
      ),
      ask(
        "What does “Same time next year?” suggest?",
        [
          "Mrs Quaye wants to help again.",
          "Mrs Quaye is tired of turtles.",
          "Esi must come back to work at the hotel.",
        ],
        "She was moved by what she saw, and she is planning for it to happen again.",
      ),
    ],
  },
  "the-crooked-bridge": {
    text: `“Ours will be perfect,” said Mateo. He had already sharpened four pencils and drawn the bridge from three different sides.

Sumi, who had been chosen as his partner, was balancing a stick of bamboo on her nose.

The task was simple. Each pair had a bundle of bamboo sticks, a ball of string and one week. On Friday, the head teacher would load every model bridge with bags of rice. The last bridge standing would win.

On Monday, Mateo measured and Sumi tied. On Tuesday, Mateo untied everything that Sumi had tied.

“Your knots are messy,” he said.

“They hold,” said Sumi.

“They don't match the drawing.”

On Wednesday, Sumi did not talk to him. She sat by the window, bending a piece of bamboo and letting it go. Bend. Spring. Bend. Spring.

By Thursday, Mateo's bridge was finished. It was as straight as a ruler. To test it, he put one small bag of rice in the middle.

Snap.

He stared at the broken sticks. There was no time to begin again. His throat felt tight, and he waited for Sumi to say, “I told you so.”

She didn't. She put her bent piece of bamboo on the table and pushed down on it with one finger. It dipped, and then it pushed back.

“Straight sticks fight the weight,” she said. “Bent ones pass it along. I think.”

Mateo looked at the curve, and then at his drawing. Slowly, he turned the paper over to the blank side. “Show me,” he said.

They worked until the caretaker rattled his keys. Sumi bent and tied. Mateo measured where each curve pressed hardest and added string there. The bridge that grew between them leaned a little to the left. It looked like a cat that had just woken up.

On Friday, some people giggled when they saw it.

The first bag of rice went on. Then the fifth. Other bridges cracked and dropped, one after another. The crooked bridge creaked, sank a little and pushed back. It was still standing when the rice ran out.

“Which of you designed it?” asked the head teacher.

“She did,” said Mateo.

“He did,” said Sumi, at exactly the same time.`,
    words: [
      { word: "bamboo", meaning: "a tall plant with strong, hollow stems" },
      { word: "caretaker", meaning: "a person who looks after a building" },
      { word: "designed", meaning: "planned how something would look and work" },
    ],
    questions: [
      ask(
        "What did Mateo do on Tuesday?",
        ["He untied Sumi's knots.", "He finished the bridge.", "He bought more bamboo."],
        "He thought her knots were messy and did not match his drawing.",
      ),
      ask(
        "What was Sumi doing by the window on Wednesday?",
        [
          "Finding out how bamboo bends.",
          "Waiting for the bell so that she could go home.",
          "Breaking Mateo's sticks.",
        ],
        "She was bending the bamboo and watching it spring back. That became her idea.",
      ),
      ask(
        "Mateo “turned the paper over to the blank side”. What does this show?",
        [
          "He was ready to try a new idea.",
          "He had used up all four of his pencils.",
          "He wanted to go home.",
        ],
        "He put his own plan away and asked Sumi to show him hers.",
      ),
      order(
        ["Mateo's bridge snapped.", "They built a curved bridge.", "The rice ran out."],
        "The straight bridge broke on Thursday, and the crooked one won on Friday.",
      ),
      ask(
        "Why do both children say that the other one designed it?",
        [
          "They have learned to value each other.",
          "They do not want to get into trouble.",
          "They have forgotten who had the idea first.",
        ],
        "The bridge needed Sumi's curves and Mateo's measuring.",
      ),
    ],
  },
  "the-elephant-on-the-windowsill": {
    text: `Somebody was moving the elephant.

It was a wooden elephant, about as long as a banana, and it lived on the shelf beside the atlases in the school library. On Monday morning, Hana found it on the windowsill. She put it back. On Tuesday, it was on the windowsill again.

“It's the cleaners,” said her friend Jude.

“The cleaners come on Fridays,” said Hana. She opened her notebook and wrote: *The Case of the Travelling Elephant*.

On Wednesday, she arrived early. The elephant was already by the window, with its trunk pointing at the glass. Hana studied the scene. There was no dust on the sill, but there were some crumbs. She tasted one. Ginger biscuit.

On Thursday, she noticed something else. The elephant never faced the playground, or the car park, or the big chestnut tree. It always faced the same way, over the rooftops.

She held up her compass. South.

Hana knew that lots of people passed through the library before school. Mr Pell, the librarian, had a cat and never ate biscuits. The chess club always sat by the door. And there was the new boy, Tariro, who had come from Zimbabwe in the middle of term. He read in the corner. He said “Good morning” and “Thank you” and not much more.

There was a packet of ginger biscuits sticking out of his bag.

Hana felt a thrill. She had solved it! She marched across the carpet with her notebook, ready to announce the answer.

Then she looked at the window again. She thought about the elephant, high on a shelf between books of maps, and about which way was south.

She closed the notebook.

On Friday morning, Tariro came in at ten past eight, as usual. The elephant was already on the windowsill. Next to it stood a small wooden giraffe, which had come from Hana's own bedroom.

He stood very still.

“I thought he might like some company,” said Hana, “while he's looking.”

Tariro touched the elephant's ear with one finger. “You can't really see it from here,” he said. “I know that.”

“What would we see, if we could?”

For a moment, she thought he would not answer. Then he pulled out a chair for her, and he put the packet of biscuits on the table between them.

“Well,” said Tariro, “first, there's my grandmother's gate.”`,
    words: [
      { word: "atlases", meaning: "books of maps" },
      { word: "compass", meaning: "a tool that shows which way is north" },
      { word: "thrill", meaning: "a sudden feeling of excitement" },
      { word: "announce", meaning: "tell everyone" },
    ],
    questions: [
      ask(
        "How did Hana know that it was not the cleaners?",
        [
          "They only came on Fridays.",
          "They never went to the library.",
          "They did not like elephants.",
        ],
        "The elephant moved on Monday and Tuesday, but the cleaners come on Fridays.",
      ),
      ask(
        "Which two clues led Hana to Tariro?",
        [
          "ginger biscuits and the way the elephant faced",
          "a cat and a chess piece",
          "a muddy shoe by the window and a lost glove",
        ],
        "The crumbs matched his biscuits, and the elephant faced south, towards Zimbabwe.",
      ),
      ask(
        "Why was Tariro moving the elephant?",
        [
          "He wanted it to look towards home.",
          "He wanted to play a clever trick on Hana.",
          "He was cleaning the shelf.",
        ],
        "The story never says so directly. We work it out from “south” and “You can't really see it from here.”",
      ),
      ask(
        "Why did Hana close her notebook?",
        [
          "She saw that kindness mattered more than solving the case.",
          "She had no pages left to write on.",
          "She thought she had the wrong person.",
        ],
        "She understood how Tariro felt, so she did not announce the answer.",
      ),
      ask(
        "What do you predict will happen after the story ends?",
        [
          "Tariro and Hana will become friends.",
          "Tariro will stop coming to the library.",
          "Hana will take the giraffe home at once.",
        ],
        "He makes room for her, shares his biscuits and begins to talk about home.",
      ),
    ],
  },
  "the-map-with-a-hole": {
    text: `Ilo was the youngest apprentice in the house of Master Oro, the finest mapmaker on the coast. She ground the inks. She sharpened the quills. She was not allowed to draw so much as a pond.

Then Master Oro hurt his hand, and the captain of the *Silver Heron* needed a map by morning.

“Copy my chart of the Scattered Islands,” said Master Oro. “Every bay. Every rock. And fill in the northern corner. It looks untidy.”

Ilo looked at the northern corner. It was bare. “What is there, Master?”

“Nobody knows. Draw something pleasant. A few islands. A whale.”

Ilo worked by candlelight. She copied every bay and every rock. At last, only the corner was left. She dipped her quill and held it over the paper.

It would be easy to draw an island. But a sailor who saw an island on a map would believe in it. He might sail towards it for fresh water. And if it was not there?

Ilo put down the quill. In the empty corner, in her neatest writing, she put four words: *We do not know.*

In the morning, Master Oro's face went as red as sealing wax. “A map with a hole in it! They will laugh at us!”

But the captain was already at the door. She rolled up the map without a word, paid for it and was gone.

Weeks passed. Nobody laughed, but nobody came to buy a map either. Master Oro hardly spoke. Ilo ground the inks and wondered if she had ruined everything.

One wet evening, the captain came back. Her coat was torn, and she was smiling.

“A storm blew us north,” she said, “right into your empty corner. My crew wanted to sail through the night. I told them, 'The map says it does not know, so we shall go slowly and look.' At sunrise, we saw rocks, sharp as teeth, as far as the eye could see.” She laid the map on the table. “Any other map would have shown us a whale.”

Master Oro was silent. Then he opened the drawer where he kept his best quill, the one with the silver tip, and he held it out to Ilo.

“The captain has seen the northern corner,” he said gruffly. “You had better draw it.”`,
    words: [
      { word: "apprentice", meaning: "someone who is learning a job from an expert" },
      { word: "quill", meaning: "a pen made from a feather" },
      { word: "chart", meaning: "a map of the sea" },
      { word: "gruffly", meaning: "in a rough, low voice" },
    ],
    questions: [
      ask(
        "What did Master Oro want in the empty corner?",
        [
          "something pleasant, even if it was not true",
          "a warning about sharp rocks",
          "the name of the ship and all of its crew",
        ],
        "“Draw something pleasant. A few islands. A whale.”",
      ),
      ask(
        "Why did Ilo decide not to draw an island?",
        [
          "A sailor might trust it and be in danger.",
          "She did not know how to draw islands.",
          "She had run out of ink and it was very late.",
        ],
        "She imagined a sailor looking for fresh water where there was none.",
      ),
      ask(
        "What does the word “apprentice” mean?",
        [
          "someone learning a job from an expert",
          "someone who sails a ship to new islands",
          "someone who sells ink",
        ],
        "Ilo was learning to be a mapmaker from Master Oro.",
      ),
      ask(
        "How did Ilo's honest words save the crew?",
        [
          "The captain went slowly and saw the rocks.",
          "The captain stayed at home.",
          "The captain sailed faster through the night.",
        ],
        "Because the map did not pretend to know, the captain waited for daylight.",
      ),
      ask(
        "What does Master Oro show by giving Ilo his best quill?",
        ["He respects her now.", "He is tired of drawing maps.", "He wants her to clean it."],
        "He speaks gruffly, but his action shows that he knows she was right.",
      ),
    ],
  },
};
