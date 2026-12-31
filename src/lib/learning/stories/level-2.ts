import type { BookTexts } from "@/lib/learning/types";
import { ask, order } from "./ask";

export const TEXTS: BookTexts = {
  "keke-number-nine": {
    text: `Mama Joy drove a bright yellow keke with a big number nine on the back. It had three wheels, two seats and one very loud horn.

On Friday, the rain came down like drums. Emeka climbed in with his school bag. Next came a tailor with a roll of cloth. Last came a tall man with a rolled-up mat on his head.

“Hold tight!” called Mama Joy.

Halfway up Market Hill, the keke stopped. Its back wheel spun round and round. Mud flew everywhere.

“We are stuck,” said the tailor. “I shall be late.”

“We are stuck,” said the tall man. “I shall be soaked.”

Emeka looked at the wheel. It was slipping because the mud was so smooth. “My football boots slip on wet grass,” he said slowly. “I need something bumpy under them. Maybe the wheel does too.”

Everyone looked at the tall man's mat.

“It is only an old one,” he said, and he pushed it under the wheel.

The tailor tied her strong cloth to the front. “Pull when I pull!” she said.

Mama Joy beeped the horn. Beep! Everybody pulled. Beep! Everybody pulled again. The wheel gripped the mat, and keke number nine jumped out of the mud.

They were all wet. They were all late. But they laughed the whole way to the top.

“No money today,” said Mama Joy. “Today, you drove me!”`,
    words: [
      { word: "keke", meaning: "a small taxi with three wheels" },
      { word: "tailor", meaning: "a person who makes clothes" },
      { word: "gripped", meaning: "held on without slipping" },
    ],
    questions: [
      ask(
        "Why did the keke stop on Market Hill?",
        [
          "Its wheel was stuck in the mud.",
          "It had run out of petrol on the hill.",
          "Mama Joy wanted a rest.",
        ],
        "“Its back wheel spun round and round. Mud flew everywhere.”",
      ),
      ask(
        "What gave Emeka his idea?",
        ["his football boots", "the loud horn", "the tailor's needle"],
        "His boots slip on wet grass and need something bumpy, just like the wheel.",
      ),
      ask(
        "“The wheel gripped the mat.” What does gripped mean?",
        ["held on without slipping", "tore into pieces", "rolled slowly away down the hill"],
        "When the wheel gripped, it stopped slipping.",
      ),
      order(
        ["The rain came down.", "They used the mat.", "The keke jumped out."],
        "The rain made the mud. The mat helped the keke to jump out.",
      ),
      ask(
        "Why did Mama Joy say, “Today, you drove me”?",
        [
          "The passengers got the keke moving.",
          "Emeka held the wheel.",
          "She had fallen asleep in the back seat.",
        ],
        "They all worked together, so she did not ask for money.",
      ),
    ],
  },
  "the-cloud-under-the-bed": {
    text: `Theo heard a sniff. It came from under his bed.

He lay down on the rug and looked. There, between his slippers and a lost sock, sat a small grey cloud.

“Please don't tell anyone,” said the cloud. “I'm hiding.”

“From what?” asked Theo.

“From thunder,” the cloud whispered. “It's so loud, and it always starts when I'm trying to rain.”

Theo understood. He did not like loud noises either. He gave the cloud his softest pillow and let it stay.

By Tuesday, his slippers were damp. By Wednesday, there was a puddle by the door. And outside, the flowers in the window boxes were hanging their heads.

“They're thirsty,” said Theo. “I think they need you.”

The cloud shook. “What if the thunder comes?”

Theo thought hard. “When the hand dryer roars at school, I hum,” he said. “I can still hear it. But I can hear me as well.”

They practised together. “Hmmmm,” went Theo. “Hmmmm,” went the cloud.

Then Theo opened the window. The little cloud squeezed out and floated up above the street. Far away, the thunder gave a long, low growl.

The cloud stopped. Theo held his breath.

“Hmmmm,” went the cloud. And it began to rain.

One by one, the flowers lifted their heads. All down the street, people put up umbrellas and wondered why the rain was humming.`,
    words: [
      { word: "damp", meaning: "a little bit wet" },
      { word: "practised", meaning: "did something again and again to get better" },
      { word: "growl", meaning: "a deep, low sound" },
    ],
    questions: [
      ask(
        "What was the cloud hiding from?",
        ["thunder", "Theo's sock", "the sun"],
        "“From thunder,” the cloud whispered.",
      ),
      ask(
        "“His slippers were damp.” What does damp mean?",
        ["a little bit wet", "very old", "too small"],
        "The cloud was dripping on them, so they were a little bit wet.",
      ),
      ask(
        "Why did the flowers hang their heads?",
        ["They needed rain.", "They were asleep.", "They were scared of Theo."],
        "“They're thirsty,” said Theo.",
      ),
      order(
        ["Theo found the cloud.", "They practised humming.", "The cloud began to rain."],
        "They practised before Theo opened the window.",
      ),
      ask(
        "What did the cloud learn?",
        [
          "You can be scared and still do it.",
          "Thunder is never really very loud.",
          "It is best to hide for ever.",
        ],
        "The thunder still growled, but the cloud hummed and began to rain.",
      ),
    ],
  },
  "the-blue-cup": {
    text: `Heron had one treasure. It was a blue cup as thin as a leaf.

One morning, Otter came to visit. Heron was out fishing, so Otter picked up the cup to look at the sky through it. Then his wet paws slipped.

Crack! The handle broke off.

Otter put the cup back on its shelf. When Heron came home, Otter said quickly, “The wind did it.”

“That bad wind!” said Heron. She marched outside and shouted, “Go away, wind! You are not my friend!”

The wind was hurt. It left the river. The reeds stood still. The leaves stood still. The little boats could not sail, and the baby birds could not learn to glide.

“It is too hot,” said the frogs.

“It is too quiet,” said the fish.

Otter sat on the bank. The day was still, but his heart was not. At last, he ran to Heron's door.

“It wasn't the wind,” he said. “It was me. I broke your cup, and then I broke the truth.”

Heron was silent for a long time. “I am sad about the cup,” she said. “But I am glad you came back.”

They stood on the hill together and called, “We are sorry, wind!”

First, one leaf moved. Then the reeds began to dance.

Otter could not mend the handle. So he filled the cup with soil and planted a tiny fern. Now, when the wind visits Heron, the fern waves hello.`,
    words: [
      { word: "treasure", meaning: "something very special to its owner" },
      { word: "reeds", meaning: "tall, thin plants that grow by water" },
      { word: "glide", meaning: "fly smoothly without flapping" },
    ],
    questions: [
      ask(
        "How did the cup break?",
        ["Otter's wet paws slipped.", "The wind blew it off its shelf.", "Heron dropped it."],
        "“Then his wet paws slipped. Crack!”",
      ),
      ask(
        "What happened when the wind left?",
        ["The boats could not sail.", "The river froze from bank to bank.", "The cup was mended."],
        "Boats need the wind. The baby birds needed it too.",
      ),
      ask(
        "“The day was still, but his heart was not.” How did Otter feel?",
        ["worried and guilty", "sleepy and warm", "proud and very happy"],
        "Otter knew the wind was being blamed for something he had done.",
      ),
      order(
        ["Otter blamed the wind.", "The wind left the river.", "Otter told the truth."],
        "The trouble grew until Otter told the truth.",
      ),
      ask(
        "How did Otter try to make things better?",
        ["He planted a fern in the cup.", "He bought a new cup.", "He hid the cup in the river."],
        "He could not mend the handle, so he gave the cup a new use.",
      ),
    ],
  },
  "the-quiet-voice": {
    text: `Amina had a quiet voice. When she answered in class, people said, “Pardon?” When she sang, nobody heard.

“Speak up, Amina!” said her friends. She tried. It felt like wearing someone else's shoes.

On Thursday, Mrs Bello brought a box to school. Inside was Biscuit, a baby goat with floppy ears.

“Biscuit is only one week old,” said Mrs Bello. But before she could say another word, a chair fell over. Bang!

Biscuit leapt out of the box, raced across the hall and squeezed under the stage.

“Come here, Biscuit!” shouted Tunde.

“BISCUIT!” yelled everyone else.

Two frightened eyes shone in the dark. Biscuit moved further back.

Amina lay down on her tummy. “They are not angry,” she said in her quiet voice. “They are just loud. I know. It makes me want to hide as well.”

The hall went silent. Everyone wanted to hear.

“It is dusty in there,” said Amina. “It is nice out here. I have half a banana.”

One small hoof came forward. Then another. Biscuit crept out and put his soft nose in Amina's hand.

Nobody cheered. They all waved their hands in the air instead, without a sound.

After that, something changed. When Amina wanted to speak, her friends did not say, “Speak up.” They leaned in and listened.

And Amina found that a quiet voice can go a long way when people make room for it.`,
    words: [
      { word: "leapt", meaning: "jumped a long way" },
      { word: "crept", meaning: "moved slowly and quietly" },
      { word: "hoof", meaning: "the hard foot of an animal such as a goat" },
    ],
    questions: [
      ask(
        "Why did Biscuit run away?",
        ["A chair fell with a bang.", "He wanted a banana.", "Mrs Bello shouted at him."],
        "“A chair fell over. Bang!” The noise frightened him.",
      ),
      ask(
        "“It felt like wearing someone else's shoes.” What does this mean?",
        [
          "Speaking loudly did not feel right for her.",
          "Amina had borrowed a pair of shoes from a friend.",
          "Her feet were hurting.",
        ],
        "Being loud was not Amina's way.",
      ),
      ask(
        "Why did shouting not work?",
        ["It scared Biscuit more.", "Biscuit was already fast asleep.", "Goats have no ears."],
        "When everyone yelled, Biscuit moved further back.",
      ),
      ask(
        "Biscuit “crept out”. How did he move?",
        ["slowly and quietly", "with a big jump", "very fast"],
        "He put one small hoof forward, then another.",
      ),
      ask(
        "What did Amina's friends learn?",
        ["To lean in and listen.", "To shout louder.", "To keep goats at home."],
        "They stopped saying “Speak up” and made room for her voice.",
      ),
    ],
  },
  "the-singing-stairs": {
    text: `Nobody liked the stairs at Number Forty. They creaked, they groaned, and there were so many of them.

Mei had just moved in on the top floor. She did not know anyone. On the first day, she stamped all the way up.

Creak. Eek. Orrr. Creak. Mmmm.

She stopped. She went back down and tried again, slowly this time. The second step said “eek”. The third step said “orrr”. The fifth step hummed.

“You're not creaking,” said Mei. “You're singing!”

She took some chalk and drew a little shape on each step: a star for high, a moon for low. Then she hopped. Star, star, moon. Star, star, moon. The stairs sang a tune.

The next morning, Mei hopped her tune again. She stopped to rest. And from far below, somebody hopped it back.

Star, star, moon.

Mei leaned over the rail. She could not see anyone. So she hopped a new tune, with a tricky bit in the middle.

There was a pause. Then the new tune came back, tricky bit and all, with an extra moon at the end.

Mei laughed. She ran down one floor, and then another. A boy with a crutch and a huge smile was standing on the third step.

“I'm Luca,” he said. “I've lived here for two years. I always thought these stairs were moaning at me.”

“They were waiting,” said Mei, “for someone to join in.”

By Sunday, there were chalk stars on every floor, and nobody at Number Forty used the lift.`,
    words: [
      { word: "creaked", meaning: "made a squeaky sound, like old wood" },
      { word: "pause", meaning: "a short stop" },
      { word: "crutch", meaning: "a stick that helps someone to walk" },
    ],
    questions: [
      ask(
        "What did Mei draw on the steps?",
        ["stars and moons", "arrows and hearts", "numbers and letters"],
        "“A star for high, a moon for low.”",
      ),
      ask(
        "Why did Mei stamp up the stairs on the first day?",
        [
          "She was unhappy about her new home.",
          "She was having a race with Luca to the top.",
          "She was singing a tune.",
        ],
        "She had just moved in and did not know anyone.",
      ),
      ask(
        "“There was a pause.” What was Luca doing in the pause?",
        ["working out the tune", "going to sleep", "leaving the building"],
        "It was a tricky tune, so he needed a moment before he hopped it back.",
      ),
      order(
        ["Mei heard the stairs sing.", "Somebody hopped the tune back.", "Mei met Luca."],
        "Mei heard Luca's hopping before she saw him.",
      ),
      ask(
        "What do you think will happen next at Number Forty?",
        [
          "More neighbours will make friends.",
          "The noisy stairs will be taken away.",
          "Mei will move out at once.",
        ],
        "There were already stars on every floor, so other people had joined in.",
      ),
    ],
  },
};
