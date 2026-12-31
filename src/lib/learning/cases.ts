import { ask, order } from "@/lib/learning/stories/ask";
import type { Question } from "@/lib/explores/types";
import type { GameLevel } from "@/lib/learning/games";

/* A clue is answered by choosing, by ordering, or by tapping the sentence that proves it. */
export type Clue =
  | { type: "ask"; question: Question }
  | { type: "find"; prompt: string; sentence: number; explain: string };
export type Case = { title: string; level: GameLevel; sentences: string[]; clues: Clue[] };

const q = (...parts: Parameters<typeof ask>): Clue => ({ type: "ask", question: ask(...parts) });
const inOrder = (...parts: Parameters<typeof order>): Clue => ({
  type: "ask",
  question: order(...parts),
});
/* `sentence` counts from 1. */
const find = (prompt: string, sentence: number, explain: string): Clue => ({
  type: "find",
  prompt,
  sentence: sentence - 1,
  explain,
});

/* Passages for Reading Detective. */
export const CASES: Case[] = [
  {
    title: "The Lost Hat",
    level: 1,
    sentences: [
      "Dan has a red hat.",
      "The wind tugs it off.",
      "The hat lands in the pond.",
      "A duck gets in the hat.",
      "Dan grins and lets the duck stay.",
    ],
    clues: [
      q("What does Dan have?", ["a red hat", "a red bag", "a big duck"], "“Dan has a red hat.”"),
      find("Which sentence tells you where the hat lands?", 3, "It lands in the pond."),
      q("What does “tugs” mean?", ["pulls", "sings", "sits"], "The wind pulls the hat off."),
      inOrder(
        ["The hat comes off.", "It lands in the pond.", "A duck gets in."],
        "First it comes off, next it lands, and last the duck gets in.",
      ),
      find("Which sentence shows that Dan is kind?", 5, "He lets the duck stay in his hat."),
    ],
  },
  {
    title: "The Hot Pan",
    level: 1,
    sentences: [
      "Mum has a hot pan.",
      "“Do not touch it,” says Mum.",
      "Tam runs to get a thick mat.",
      "Mum sets the pan on the mat.",
      "The fish is hot, but Tam's hands are not.",
    ],
    clues: [
      q("What is hot?", ["the pan", "the mat", "the bed"], "“Mum has a hot pan.”"),
      find("Which sentence is a warning?", 2, "“Do not touch it” keeps Tam safe."),
      q(
        "Why does Tam get a mat?",
        ["to put under the pan", "to sit on", "to wash the fish"],
        "Mum sets the hot pan on the mat.",
      ),
      inOrder(
        ["Mum has a hot pan.", "Tam gets a mat.", "The pan is on the mat."],
        "Tam gets the mat before Mum can put the pan on it.",
      ),
      find("Which sentence tells you what is in the pan?", 5, "There is hot fish in it."),
    ],
  },
  {
    title: "Bath Day for Ben",
    level: 1,
    sentences: [
      "Ben is a big dog.",
      "It is his bath day.",
      "Ben hides under the bed.",
      "His long tail sticks out.",
      "“I see you, Ben,” says Jan.",
      "Splash! Now Jan is wet too.",
    ],
    clues: [
      q("Who is Ben?", ["a big dog", "a small cat", "Jan's dad"], "“Ben is a big dog.”"),
      find("Which sentence tells you where Ben hides?", 3, "He is under the bed."),
      q(
        "Why does Ben hide?",
        ["He does not want a bath.", "He wants to nap.", "He is playing with a cat."],
        "It is his bath day, and then he hides.",
      ),
      find("Which sentence tells you how Jan finds Ben?", 4, "She can see his long tail."),
      q(
        "How does Jan get wet?",
        ["Ben splashes her.", "It rains.", "She falls in a pond."],
        "Ben is in the bath. Splash!",
      ),
    ],
  },
  {
    title: "The Midnight Noise",
    level: 2,
    sentences: [
      "Crunch, crunch, crunch.",
      "Rosie sat up in bed.",
      "The noise was coming from the kitchen.",
      "She took her torch and crept down the stairs.",
      "The biscuit tin lay open on the floor.",
      "A trail of tiny wet footprints led to the back door.",
      "Rosie shone her torch into the garden, and two bright eyes looked back.",
      "A small, round hedgehog was carrying away the last biscuit.",
    ],
    clues: [
      q(
        "Where did the noise come from?",
        ["the kitchen", "the garden", "Rosie's bedroom"],
        "“The noise was coming from the kitchen.”",
      ),
      q(
        "Rosie “crept” down the stairs. How did she go?",
        ["slowly and quietly", "with a big jump", "as fast as she could"],
        "She did not want to be heard.",
      ),
      find("Which sentence shows which way the thief went?", 6, "The footprints led to the door."),
      inOrder(
        ["Rosie heard a noise.", "She found the tin.", "She saw a hedgehog."],
        "She followed the clues from the noise to the hedgehog.",
      ),
      q(
        "What had the hedgehog been doing in the kitchen?",
        ["eating biscuits", "looking for Rosie", "mending the door"],
        "The crunching, the open tin and the last biscuit all fit together.",
      ),
    ],
  },
  {
    title: "Why Does Popcorn Pop?",
    level: 2,
    sentences: [
      "Every grain of popcorn has a tiny drop of water inside it.",
      "The outside of the grain is hard, like a shell.",
      "When the grain gets hot, the water turns into steam.",
      "Steam needs much more space than water.",
      "It pushes and pushes against the shell.",
      "At last, the shell bursts with a loud pop.",
      "The soft inside puffs out and turns white.",
    ],
    clues: [
      q(
        "What is inside every grain?",
        ["a drop of water", "a bit of salt", "a tiny seed of rice"],
        "The first sentence tells us.",
      ),
      find("Which sentence tells you what heat does to the water?", 3, "It turns into steam."),
      q(
        "What does “bursts” mean?",
        ["breaks open suddenly", "gets very cold", "slowly melts"],
        "The shell breaks open with a loud pop.",
      ),
      inOrder(
        ["The grain gets hot.", "Steam pushes the shell.", "The shell bursts."],
        "Heat makes steam, and steam breaks the shell.",
      ),
      q(
        "What might happen to a grain with no water inside?",
        ["It would not pop.", "It would pop twice.", "It would turn blue."],
        "Without water, there is no steam to push the shell open.",
      ),
    ],
  },
  {
    title: "Yemi's Short Cut",
    level: 2,
    sentences: [
      "Yemi was late for football, so he took a short cut.",
      "He climbed over a wall and landed in a puddle.",
      "He squeezed through a hedge and lost a shoe.",
      "He stopped to pull it out, and a goat ate his sandwich.",
      "When he reached the field, his team were packing up.",
      "“You should have used the path,” said his sister.",
      "“It takes five minutes.”",
    ],
    clues: [
      q(
        "Why did Yemi take a short cut?",
        ["He was late.", "He was hungry.", "The path was closed."],
        "“Yemi was late for football, so he took a short cut.”",
      ),
      find("Which sentence tells you how he lost his lunch?", 4, "The goat ate his sandwich."),
      inOrder(
        ["He landed in a puddle.", "He lost a shoe.", "He reached the field."],
        "The wall came first, then the hedge, then the field.",
      ),
      find("Which sentence shows that he missed the game?", 5, "His team were already packing up."),
      q(
        "What is funny about the short cut?",
        ["It took longer than the path.", "It was made of grass.", "The goat knew the way."],
        "The path takes only five minutes.",
      ),
    ],
  },
  {
    title: "The Silent Violin",
    level: 3,
    sentences: [
      "For three weeks, no music had come from the flat upstairs.",
      "Mr Anand had played his violin every evening for as long as Nia could remember.",
      "Now there was only the sound of his slippers, moving slowly from one end of the room to the other.",
      "On Saturday, Nia met him by the letterboxes, and one of his hands was wrapped in a thick bandage.",
      "“It will mend,” he said, but he did not look at her when he said it.",
      "That evening, Nia took out the recorder that she had not touched since Christmas, and she opened her window as wide as it would go.",
      "Her tune was slow, and it had several wrong notes in it.",
      "Above her, the slippers stopped.",
      "Then, very softly, a foot began to tap.",
    ],
    clues: [
      find("Which sentence explains why the violin was silent?", 4, "His hand was injured."),
      q(
        "Mr Anand “did not look at her when he said it”. What does this suggest?",
        [
          "He was worried that it might not mend.",
          "He was angry with Nia.",
          "He was looking for a letter.",
        ],
        "His words are hopeful, but the way he says them is not.",
      ),
      q(
        "Why did Nia open her window so wide?",
        [
          "So that Mr Anand could hear her play.",
          "So that she could cool the room down.",
          "So that she could call to a friend.",
        ],
        "She wanted her music to reach the flat upstairs.",
      ),
      inOrder(
        ["The music stopped.", "Nia played her recorder.", "A foot began to tap."],
        "The silence lasted three weeks before Nia played.",
      ),
      find(
        "Which sentence is the first sign that her idea had worked?",
        8,
        "The slippers stopped because he was listening.",
      ),
    ],
  },
  {
    title: "Life in the Air",
    level: 3,
    sentences: [
      "The common swift spends almost its whole life in the air.",
      "It eats, drinks and even sleeps while it is flying.",
      "Scientists fitted tiny trackers to some swifts and found that a few stayed in the air for ten months without landing.",
      "They come down only to nest.",
      "A swift's legs are so short that it finds it hard to take off from flat ground.",
      "For that reason, it nests in high places, where it can simply drop into the air.",
      "Every year, swifts travel from Europe to Africa and back again.",
    ],
    clues: [
      q(
        "How did scientists learn how long swifts can fly?",
        ["They used tiny trackers.", "They followed them by boat.", "They asked other people."],
        "The third sentence describes the trackers.",
      ),
      find("Which sentence gives the only reason for landing?", 4, "They come down only to nest."),
      q(
        "Why does a swift nest in high places?",
        [
          "It can drop straight into the air.",
          "It likes to be near people.",
          "It is afraid of flying.",
        ],
        "Its short legs make it hard to take off from the ground.",
      ),
      q(
        "What would be hardest for a swift?",
        [
          "taking off from a flat playground",
          "sleeping above the clouds",
          "drinking while it flies",
        ],
        "The text says flat ground is a problem because of its short legs.",
      ),
      q(
        "Which sentence sums up the passage best?",
        [
          "Swifts are made for life in the air.",
          "Trackers are useful to scientists.",
          "Africa is a long way from Europe.",
        ],
        "Every part of the passage is about living in the air.",
      ),
    ],
  },
  {
    title: "The Wrong Suitcase",
    level: 3,
    sentences: [
      "The suitcase was blue with a squeaky wheel, and so was Ada's.",
      "It was only when she opened it at her grandfather's house that her heart sank.",
      "Inside were a tiny pair of ballet shoes, a card covered in glitter and a toy rabbit with one ear chewed flat.",
      "“It's only a rabbit,” said her brother.",
      "Ada read the card again: “To Nana, see you at the hospital on Sunday.”",
      "She looked at the clock, and it was already Saturday evening.",
      "“Grandpa,” she called, reaching for her coat, “how late does the airport stay open?”",
    ],
    clues: [
      q(
        "How did Ada pick up the wrong suitcase?",
        [
          "It looked just like her own.",
          "Her brother gave it to her.",
          "It was the only one there.",
        ],
        "Both were blue, and both had a squeaky wheel.",
      ),
      q(
        "“Her heart sank.” What does this mean?",
        ["She felt dismayed.", "She felt ill.", "She felt excited."],
        "She had just seen that the suitcase was not hers.",
      ),
      q(
        "The rabbit has “one ear chewed flat”. What does this tell us?",
        [
          "A small child loves it very much.",
          "It was bought that morning.",
          "Ada's brother had been chewing it.",
        ],
        "A toy gets worn like that when it is loved and carried everywhere.",
      ),
      find("Which sentence tells you why Ada has to hurry?", 6, "The hospital visit is tomorrow."),
      q(
        "What is Ada going to do?",
        ["Take the suitcase back tonight.", "Keep the toy rabbit.", "Post the card on Monday."],
        "She is reaching for her coat and asking about the airport.",
      ),
    ],
  },
];
