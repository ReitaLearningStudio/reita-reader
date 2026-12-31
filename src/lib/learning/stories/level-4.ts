import type { BookTexts } from "@/lib/learning/types";
import { ask, order } from "./ask";

export const TEXTS: BookTexts = {
  "the-river-remembers": {
    text: `“A river remembers,” Ebiere's grandmother used to say, “even when people forget.”

Ebiere had always thought of it as one of Grandmother's sayings, like the one about yawning and chickens. She did not think about it seriously until the day the surveyors came.

They hammered a row of orange pegs into the wide, grassy field behind the village. By lunchtime, there was a painted sign: SITE OF THE NEW ODIAMA MARKET. OPENING NEXT YEAR.

Everybody was delighted. The old market was cramped and dark, and the roof leaked. The new one would have proper stalls and electric lights. Ebiere's own mother, who sold smoked fish, stood gazing at the sign as if it were a sunrise.

Only Grandmother frowned. “Who builds a house in someone else's bed?” she muttered.

“Whose bed, Grandmother?”

But Grandmother merely pointed her stick at the field and went inside.

The words bothered Ebiere like a stone in a sandal. That evening, she walked across the field, looking properly for the first time. It was not quite flat. It dipped in the middle, in a long, gentle curve. The mango trees all grew along the edges of the dip and never inside it. And when she dug with her heel, she did not find red earth, as she did at home. She found smooth, grey, rounded pebbles.

She put three of them in her pocket.

The next day, she asked old Mr Dokubo, who had been the ferryman, what the field was called before it was a field. He scratched his chin. “We called it Tamuno's Bend,” he said. “I never knew why. There is no bend.”

But there had been one. Ebiere was suddenly certain of it.

At school, Mr Briggs let her look through a box of papers that nobody had opened for years. Near the bottom was a photograph, brown with age. It showed women washing clothes at the edge of wide, bright water. Behind them stood a young mango tree with a double trunk. Ebiere knew that tree. She had climbed it. It stood at the edge of the field, and there was no water anywhere near it now.

The river had once flowed exactly where the market was going to be built. It had moved. And what had moved away could move back.

It took all her courage to stand up at the village meeting. The chairman smiled at her kindly, which was worse than if he had frowned.

“My dear,” he said, “that river has not come this way in fifty years. We cannot stop progress because of an old photograph.”

There was a murmur of agreement. Ebiere saw her mother looking down at her hands. She knew what the new market meant to her. For a moment, she wished that she had left the pebbles in the ground.

“I don't want to stop it,” she said. Her voice wobbled, so she started again. “I want my mother to have a stall with electric lights. I want it so much that I don't want it to be washed away.”

She laid the pebbles on the table, and then the photograph. She told them about the dip, and the mango trees, and the name that nobody could explain. “One of these could be an accident,” she said. “But all of them together are the river talking. We can build on the high ground by the school. It is only a longer walk.”

Nobody spoke. Then Mr Dokubo stood up, leaning on his old paddle. “I carried people across this water for forty years,” he said, “and I forgot. A child had to remind me.”

The orange pegs were moved. Some people grumbled about the longer walk, and they went on grumbling right through the building, and the painting, and the grand opening.

They stopped in the second rainy season. It rained for eleven days, and on the twelfth morning, the village woke to a sound that only the oldest people knew. Ebiere ran out in her nightdress. The field was gone. In its place, wide and brown and glittering, lay Tamuno's Bend, curving between the mango trees as though it had never been away.

Up on the high ground, the lights of the market were just coming on.

Grandmother came to stand beside her. For once, she had no saying ready. She simply reached into her pocket, took out three smooth, grey pebbles and gave them back to the river.`,
    words: [
      { word: "surveyors", meaning: "people who measure land before something is built" },
      { word: "cramped", meaning: "without enough space" },
      { word: "murmur", meaning: "the low sound of people speaking quietly" },
      { word: "progress", meaning: "change that makes life better" },
    ],
    questions: [
      ask(
        "What did Grandmother mean by “someone else's bed”?",
        [
          "the old bed of the river",
          "a bedroom in a neighbour's house",
          "a place where goats slept",
        ],
        "A river lies in a river bed. The field was the place where the river used to flow.",
      ),
      ask(
        "Which piece of evidence best proved that water had once been in the field?",
        [
          "the photograph with the double-trunked tree",
          "the orange pegs",
          "the painted sign about the opening of the new market",
        ],
        "It showed wide water beside a tree that Ebiere could still find at the edge of the field.",
      ),
      ask(
        "Why was the chairman's kind smile “worse than if he had frowned”?",
        [
          "It showed that he was not taking her seriously.",
          "It showed that he was angry with her.",
          "It showed that he already agreed with her.",
        ],
        "He smiled as people sometimes smile at a small child, not at someone with an important point.",
      ),
      order(
        ["Ebiere found smooth pebbles.", "The pegs were moved.", "The river came back."],
        "Her evidence persuaded the village before the great rains came.",
      ),
      ask(
        "Which sentence best sums up the message of the story?",
        [
          "Good progress listens to what the past can teach.",
          "New buildings are always a mistake.",
          "Old people remember everything, so always obey them.",
        ],
        "The village still got its market, but in a place chosen with care. Even Mr Dokubo had forgotten.",
      ),
    ],
  },
  "the-poem-in-the-pocket": {
    text: `The coat came from the second-hand stall on Balogun Street. It was brown, with a torn lining and one button missing, and it was the only one that fitted. Femi wore it home in a bad temper.

He found the paper that evening. It had slipped through a hole in the pocket and was folded into a tight, soft square. On it, in faded blue ink, somebody had written a poem.

It was about a gate. That was all: an ordinary iron gate that watched people leave in the morning and counted them home at night. But by the last line, Femi had goosebumps all the way up his neck.

He should have thought about who had written it. Instead, he thought about the school poetry competition, which closed the next day, and about his own entry, which was called “My Dog” and had taken him four minutes.

*Nobody will ever know,* he told himself. He copied out the poem in his best handwriting.

He won.

They read it aloud in assembly. The hall went so quiet that you could hear the ceiling fans. Teachers who had never noticed Femi stopped him in the corridor to shake his hand. His mother pinned the certificate to the kitchen wall, stepped back to look at it, and then moved it a little higher.

It ought to have been the best week of his life. So it was strange that he had stopped looking at that wall. He ate his breakfast facing the window. When his little sister asked him to write a poem for her birthday, he shouted at her, and then he could not explain why.

“Such a wonderful idea, a gate that counts people,” said Mrs Ade, his English teacher. “Wherever did it come from?”

“It just came,” said Femi. That, at least, was nearly true. It made him feel worse than an ordinary lie.

On Friday, he was the last to leave. Old Mr Sule, the gatekeeper, was waiting to lock up, as he did every evening.

“Two hundred and twelve,” said Mr Sule.

“Sorry, sir?”

“You are number two hundred and twelve. Everyone who came in has now gone out.” The old man smiled and began to turn the key. “I like to be sure. It is a foolish habit.”

Femi's mouth went dry. *And counted them home at night.* He looked at the iron gate, and then at the old man's thin jacket. It was a chilly evening.

“Mr Sule,” he said slowly, “did you use to have a brown coat?”

“Ah! You have a good memory. I sold it in the rainy season, when my wife was ill.” Mr Sule peered at him, and then at the sleeve, and then at the place where the button should have been. “Well, well,” he said softly. “It looks better on you.”

He did not mention the poem. He had been standing at the back of the hall during assembly. He must have heard every word. That was what Femi could not bear: Mr Sule had known for a whole week, and he had said nothing, and he had gone on counting Femi home.

Femi could have said thank you and walked away. The gate was open.

“It was yours,” he said. “The poem. I found it, and I said it was mine.” It came out in a rush, and then there was nothing left to hide behind. “Why didn't you tell anyone?”

Mr Sule considered this for some time. “I wrote that forty years ago,” he said at last. “I never showed it to a soul. I thought, who wants a poem from a gatekeeper? Then I heard two hundred people hold their breath.” He shook his head in wonder. “You did a wrong thing, my son. But I will not pretend that it gave me nothing.”

On Monday, Femi went to see Mrs Ade before the bell. It was the longest corridor in the world. She did not shout, and that was hard. The certificate came down from the kitchen wall, and that was harder. For a while, people whispered when he passed.

But there was another assembly. This time, an old man in a brown coat with a brand-new button walked slowly to the front, unfolded a piece of paper and read in his own voice.

Afterwards, Femi went home and sat down at the table with a pencil. He crossed out a great deal. It took him not four minutes but four days, and the poem was only eight lines long. It was about a boy who learns how heavy a stolen thing can be, even when it weighs no more than paper.

It did not win anything. His mother pinned it to the wall.`,
    words: [
      { word: "lining", meaning: "the cloth on the inside of a coat" },
      { word: "goosebumps", meaning: "tiny bumps on the skin when you are cold or moved" },
      { word: "peered", meaning: "looked carefully" },
      { word: "considered", meaning: "thought about something carefully" },
    ],
    questions: [
      ask(
        "Why did Femi eat his breakfast facing the window?",
        [
          "He felt guilty about the certificate.",
          "He was watching for Mr Sule.",
          "He wanted to see if it was going to rain.",
        ],
        "He could not bear to look at the wall where a prize he had not earned was hanging.",
      ),
      ask(
        "What made Femi realise that Mr Sule was the poet?",
        [
          "He counted people home, like the gate in the poem.",
          "He was reading a book of poems.",
          "His name was written on the back of the paper.",
        ],
        "“Two hundred and twelve.” The habit matched the line in the poem.",
      ),
      ask(
        "“I will not pretend that it gave me nothing.” What did Mr Sule gain?",
        [
          "He learned that people were moved by his poem.",
          "He was given the prize money that Femi had won.",
          "He got his old coat back at once.",
        ],
        "He had never shown the poem to anyone, and he heard two hundred people hold their breath.",
      ),
      ask(
        "What does “considered” mean in “Mr Sule considered this for some time”?",
        ["thought about it carefully", "laughed about it", "refused to say anything about it"],
        "He took his time before he gave an honest answer.",
      ),
      ask(
        "Why does the story end with a poem that “did not win anything”?",
        [
          "Honest work is worth more to Femi than a prize.",
          "Femi has decided never to write again.",
          "The judges did not know that he had entered.",
        ],
        "The poem took him four days and was truly his own, so it earned its place on the wall.",
      ),
    ],
  },
  "the-clocks-on-harmattan-street": {
    text: `Every clock in Grandpa Idris's shop told a different time, and every one of them was wrong.

There were forty-three of them. They ticked on the shelves and ticked on the walls, and one ticked in the sink. To Safiya, who was helping in the holidays, it was the untidiest sound in the world.

“Grandpa, you're a clockmaker,” she said. “Shouldn't they match?”

“Hmm,” said Grandpa. He was polishing a brass clock with a crack across its face. It said twenty past six.

Outside, the harmattan wind blew dust along the street and turned the sun into a pale coin. There were not many customers. People looked at their phones now if they wanted to know the time. Safiya's mother had said that Grandpa was getting forgetful.

Safiya had seen it for herself. He had called her by her mother's name, twice. He had put his glasses in the biscuit tin. So on Tuesday, while he was sleeping in his chair, she decided to do something kind.

She checked her phone. It was fourteen minutes past two. Then she went round the whole shop with the winding key. She corrected the tall clock and the tiny clock, the clock shaped like a ship and the clock in the sink. It took her nearly two hours. When she had finished, all forty-three ticked together, like soldiers marching. It was beautiful.

Grandpa opened his eyes.

He did not smile. He turned slowly in his chair, looking from one clock to the next, and Safiya saw something in his face that she had never seen there before. He looked like someone who has come home to find the furniture gone.

“Where are they?” he whispered.

“They're all here, Grandpa. I only made them right.”

He got up and touched the brass clock with the crack across its face. “Twenty past six,” he said. “What was it? Something was at twenty past six.” His hands had begun to shake. “I can't find it. I can't find it.”

And then Safiya understood, all at once, and she went cold.

They had never been wrong. They had never been telling the time at all.

She ran to the back of the shop, where the big grey ledger lay under a heap of old bills. She carried it to the lamp. The pages were filled with small, neat writing, one line for each clock.

*Brass, cracked. Twenty past six. The evening I met Halima. It was raining. She laughed at my umbrella.*

*Ship. Five minutes to four. Our Zainab is born, and she is furious about it.*

*Tall clock. Noon exactly. My father gives me the key to the shop.*

Safiya turned the pages with a lump in her throat. Near the end, the writing grew shakier, and the ink was new.

*Little blue one. Half past nine. Safiya, aged four, falls asleep on my shoulder in the middle of asking why.*

He had known. He had known for a long time that the days were slipping away from him, and so he had put them where he could hear them.

“Grandpa,” she said. “Sit down. I'll find it for you.”

She took the brass clock on to her knee. She turned the hands back, slowly, to twenty past six. Then she read him the line about the rain and the umbrella.

It was like watching someone light a lamp in a far-off window. “It was a terrible umbrella,” said Grandpa Idris. “It had a hole in it. She said that I must be the only man in the city who carried his own private waterfall.”

They did them all, one by one, until long after dark. Some lines he remembered before she had finished reading. Some took a while. For three of them, he only shook his head. When that happened, Safiya read the line again and told him, “It's all right. I'll keep that one.”

By bedtime, the shop was full of its old, untidy ticking. She lay and listened to it. It did not sound untidy any more. It sounded like a room full of people, all telling their favourite story at the same time.

On the last day of the holidays, there was a parcel beside her plate. Inside was a small, plain clock. It was not ticking, and its hands were folded together at twelve.

“It has no time yet,” said Grandpa. “You must choose it.”

Safiya looked at the dust dancing in the doorway, and the forty-three clocks, and the old man with his glasses on upside down. She did not need to think for very long.

She checked her phone, and she set the hands to now.`,
    words: [
      { word: "harmattan", meaning: "a dry, dusty wind that blows across West Africa" },
      { word: "ledger", meaning: "a large book for keeping records" },
      { word: "furious", meaning: "extremely angry" },
      { word: "a lump in her throat", meaning: "a tight feeling when you are close to tears" },
    ],
    questions: [
      ask(
        "Why did each clock show a different time?",
        [
          "Each one marked an important moment in Grandpa's life.",
          "They were all too old and dusty ever to be repaired.",
          "Grandpa had forgotten how clocks work.",
        ],
        "The ledger gives a memory for every clock, such as the evening he met Halima.",
      ),
      ask(
        "“He looked like someone who has come home to find the furniture gone.” How did Grandpa feel?",
        [
          "lost, because something precious had disappeared",
          "pleased, because the shop was tidy",
          "angry, because somebody had robbed his shop",
        ],
        "Without the special times, he could not find his memories.",
      ),
      ask(
        "“It was like watching someone light a lamp in a far-off window.” What is happening?",
        [
          "Grandpa's memory is coming back.",
          "A neighbour has turned on a light.",
          "The shop is getting dark.",
        ],
        "The writer compares a returning memory to a light appearing in the distance.",
      ),
      ask(
        "When Safiya says, “I'll keep that one,” what does she mean?",
        [
          "She will remember it for him.",
          "She will take the clock home.",
          "She will cross that line out of the ledger.",
        ],
        "If he can no longer hold a memory, she will look after it.",
      ),
      ask(
        "Why does Safiya set her new clock to “now”?",
        [
          "This moment with Grandpa is one she wants to keep.",
          "She wants to know the correct time.",
          "She does not understand how the clocks work.",
        ],
        "She has learned that a clock can hold a memory, and she chooses this one.",
      ),
    ],
  },
  "the-night-of-forty-headlights": {
    text: `The lighthouse on Skerra had not needed a keeper for thirty years. A computer switched on the lamp at dusk and switched it off at dawn, and nobody on the island gave it a thought.

Tunde had been sent from Ibadan to spend the summer with his aunt, and so far, Skerra had offered him rain, sheep and his cousin Isla, who knew everything and said so.

“That's the *Mairi Bell*,” Isla announced, pointing at a dot on the grey sea. “She's the evening ferry. Mum's on her tonight. She'll be in at nine.”

“If she can find it,” said Tunde. A bank of fog was rolling in behind the dot, as thick as wool.

“She follows the light, obviously.”

At twenty to nine, there was a flash, a crack of thunder and a loud *thunk*. Every window in the village went black.

The cousins looked at each other. Then they both looked up the hill.

The lighthouse was dark.

“There's a backup battery,” said Isla. “It'll come on in a second.” They counted. One second became sixty. Isla's face looked very white. “There are rocks on both sides of the harbour,” she said, in a voice that did not know everything after all. “The gap's only as wide as the football pitch.”

They ran. At the harbour office, Mr Rennie was shouting into the radio, but all that came back was a hiss. “The lightning's got the mast,” he said. “I can't reach her. The coastguard's launched a boat, but it's forty minutes away.”

“Can't we light the lamp ourselves?” asked Isla.

“With what? A candle? The fog would swallow it.”

Tunde had been staring out of the window. It was not the sea that he was looking at. It was Mr Rennie's van, whose headlights had been left on. They made two solid, golden bars in the fog.

“At home, the power goes off all the time,” he said. “You don't wait for one big light. Everybody brings a small one.” He turned round. “How many cars are there on this island?”

Mr Rennie opened his mouth, and shut it again. “Forty,” he said. “Near enough.”

There were no phones. So Isla, who knew everyone, took the houses on the shore road, and Tunde took the ones on the hill. He hammered on doors with both fists. Now he had to make strangers believe him in one breath. “The ferry can't see! Bring your car to the harbour wall!” Some asked questions. Most of them simply reached for their keys.

They came down the hill in the dark, a slow river of lights: cars, vans, a tractor, the school minibus and a very old lady on a mobility scooter with a lamp on the front.

And then it nearly went wrong. They parked in a crowd, pointing everywhere, and the fog turned into one huge, glowing blur.

“That's worse!” cried Isla. “She'll see a light, but she won't know where the gap is!”

She was right. A light was not enough. It had to *mean* something. Tunde shut his eyes and thought of the airport at night and of two bright rows, running side by side, that said as clearly as words: *here, come down here, between us.*

“Two lines!” he shouted. “One on each side of the gap! Leave the middle dark!”

It took the longest six minutes of his life. Mr Rennie waved the cars out along the left-hand wall. Isla ran ahead of the tractor and guided it, backwards, along the right. One by one, the headlights swung round and settled. Two golden rows reached out into the fog, and between them lay a wide, black road of water.

Then someone turned off an engine, and everybody did the same, and they listened.

Waves. A sheep, complaining. And then, a long way out, a horn.

It sounded again, closer. A shadow thickened in the fog. The *Mairi Bell* slid out of the grey, exactly in the middle of the gap, so slowly that she hardly made a ripple. No one cheered until her rope was tied. Then the noise was tremendous.

Isla's mother was the third person down the gangway. Isla held on to her for a long time. When she finally let go, she wiped her nose on her sleeve and turned to Tunde.

“I'd have waited for the battery,” she said.

“I'd have parked them all in a heap,” said Tunde.

An engineer came on Monday to mend the lighthouse. It shines every night, as it always did. But on the wall of the harbour office there is now a list, written by hand, with forty names on it, and next to each name is a place to park.

The very last line says: *Tunde (Ibadan). Two torches. Knows what to do.*`,
    words: [
      { word: "dusk", meaning: "the time when it is just getting dark" },
      { word: "coastguard", meaning: "a team that rescues people at sea" },
      { word: "gangway", meaning: "a small bridge for getting on and off a ship" },
      { word: "tremendous", meaning: "very great" },
    ],
    questions: [
      ask(
        "Why did the lighthouse go dark?",
        [
          "Lightning cut the power and the backup failed.",
          "The keeper had fallen asleep and let it go out.",
          "Someone had stolen the lamp.",
        ],
        "There was a flash and a “thunk”, and the backup battery never came on.",
      ),
      ask(
        "“In a voice that did not know everything after all.” How did Isla feel?",
        ["frightened for her mother", "bored with Tunde and his stories", "proud of the island"],
        "Her mother was on the ferry, and there were rocks on both sides of the gap.",
      ),
      ask(
        "Why was the first crowd of headlights a problem?",
        [
          "It did not show the captain where the gap was.",
          "It was not bright enough to be seen through the fog.",
          "It blocked the road to the lighthouse.",
        ],
        "“A light was not enough. It had to mean something.”",
      ),
      order(
        ["The power went off.", "The cars made two lines.", "The ferry reached the harbour."],
        "The two lines came after the crowded first try and before the ferry arrived.",
      ),
      ask(
        "Which experiences from his own life helped Tunde to solve the problem?",
        [
          "power cuts at home and seeing a runway from the air",
          "sailing a ferry and mending batteries",
          "looking after sheep and driving a tractor",
        ],
        "Power cuts taught him that many small lights help. The runway taught him to make two rows.",
      ),
    ],
  },
  "seventeen-litres": {
    text: `The rooftop farm at Kilimo Primary had two hundred and six plants, eleven young gardeners and one robot.

The robot was called Pembe. It was the size of a wheelbarrow, with a watering arm and a voice like a polite kettle. Every evening, it rolled between the beds and gave each plant precisely what it needed. It had never made a mistake. It had never been asked a difficult question.

Then the rains failed. For nine weeks, Nairobi baked under a sky like an empty plate. On Thursday, the city sent a message to every school: until further notice, roof gardens would receive seventeen litres of water a day.

“We need fifty,” said Wanjiru, reading it twice.

The gardeners gathered in the shade of the lemon tree. It was the oldest thing on the roof. It had been planted by the very first class, before Pembe was built, and it leaned on a wooden crutch.

“Pembe,” said Wanjiru, “what should we do?”

The robot hummed for two whole seconds. “I have an answer,” it said. “To produce the most food, stop watering the plants that give the least. Begin with the lemon tree. It uses six litres a day. This year, it has given four lemons.”

There was a horrified silence.

“You can't kill the lemon tree!” said Baraka.

“I am not able to kill,” said Pembe. “I am only able to stop.”

“That's the same!”

“But it's right, isn't it?” said Achieng quietly. She was looking at the bean plants, whose leaves had begun to curl. “The beans go to the kitchen. Some children here don't get much supper. You can't eat a lemon tree just because you feel fond of it.”

After that, everybody spoke at once. Baraka said that some things mattered even if you couldn't count them. Achieng said that this was easy to say if you weren't hungry. Someone suggested giving every plant the same amount, and that sounded fair until Pembe calculated the result: seventeen litres, shared equally among two hundred and six plants, would not be enough to save a single one of them.

Wanjiru, who was supposed to be in charge, listened with her chin on her knees. The trouble was that nobody was wrong. She had always believed that if you had all the facts, the answer would be sitting there among them, like an egg in a nest. Now she had all the facts, and there was no egg.

“Pembe,” she said slowly, “when I asked what we should do, how did you know what I wanted?”

“You did not say. I used my first instruction: *produce the most food.*”

“Who gave you that?”

“The people who built me.”

“So you gave us the right answer,” said Wanjiru, “to somebody else's question.” She got to her feet. “What if we ask a different one? Not, which plants should we stop watering? What if we ask, how can we keep the beans *and* the tree alive until it rains?”

Pembe hummed. “I do not have enough information,” it said at last. “I only know about the water in the tank.”

“Then what about the water that isn't in the tank?” said Achieng.

It turned out that there was a surprising amount of it. There was the water in which the cook washed the rice: nine litres. There was the water that dripped, all day and unnoticed, from the pipe behind the science room: four litres, if you put a bucket under it. There was the cold water that everyone let run away while they waited for the shower to get warm. They spread straw over the soil to keep it cool. They moved the beans under the wide, untidy branches of the lemon tree, and there, out of the burning sun, the beans needed only half as much to drink.

“I did not know that,” said Pembe. “In my records, the tree gives four lemons. There is no space in my records for shade.”

“Then we'll make one,” said Wanjiru.

They did not save everything. The lettuces died in the first week, and the last of the strawberries in the second. Achieng and Baraka carried them to the compost together. But on the thirty-first day, when the first fat drops of rain smacked down on the hot roof, there were still a hundred and forty plants there to feel it.

The gardeners danced until they were soaked. Pembe stood in the middle of them with the rain drumming on its lid.

“I have a question,” it said.

Everybody stopped.

“You have all the water you need now,” said Pembe. “Should I still put the bucket under the pipe?”

Wanjiru looked at Achieng, and Achieng looked at Baraka. Slowly, all three of them began to smile.

“What do *you* think, Pembe?” said Wanjiru.`,
    words: [
      { word: "precisely", meaning: "exactly" },
      { word: "horrified", meaning: "very shocked and upset" },
      { word: "calculated", meaning: "worked out with numbers" },
      { word: "compost", meaning: "old plants that rot down to feed the soil" },
    ],
    questions: [
      ask(
        "Why did Pembe choose the lemon tree first?",
        [
          "It used a lot of water and gave little food.",
          "It was blocking the path to the bean plants.",
          "It was already dead.",
        ],
        "It used six litres a day and had given only four lemons that year.",
      ),
      ask(
        "Why would it not help to give every plant the same amount?",
        [
          "Each plant would get too little to live.",
          "The robot refused to do it.",
          "The lemon tree would drink all of it before the beans.",
        ],
        "Sharing equally sounded fair, but it would not have saved a single plant.",
      ),
      ask(
        "“The right answer to somebody else's question.” What did Wanjiru mean?",
        [
          "Pembe was following its builders' goal, not the gardeners'.",
          "Pembe had been talking to another school.",
          "Pembe had made a mistake when it worked out the sums.",
        ],
        "Pembe's goal was to produce the most food. The gardeners cared about other things too.",
      ),
      ask(
        "What was the lemon tree worth that Pembe had not counted?",
        ["its shade, which helped the beans", "its flowers, which were sold", "its wooden crutch"],
        "“There is no space in my records for shade.”",
      ),
      ask(
        "Why do the children smile at the end?",
        [
          "Pembe has begun to think about what is wise, not just what it is told.",
          "Pembe has broken down in the rain.",
          "Pembe has promised to grow many more lemons for them all next year.",
        ],
        "It asks its first question, and it is a question about caring for water even when there is plenty.",
      ),
    ],
  },
};
