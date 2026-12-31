import type { BookTexts } from "@/lib/learning/types";
import { ask, order } from "./ask";

export const TEXTS: BookTexts = {
  "the-pot-band": {
    text: `Bam! Bam! Ben hits a pot.

Ting! Ting! Ify taps a cup.

Tap! Tap! Sam has two big sticks.

“We are a band!” they sing.

Lola runs in. “Can I play?” she asks.

“Yes!” says Ben. “Get a thing to hit.”

Lola looks in the box. No pot.

She looks on the shelf. No cup.

She looks under the bed. No sticks.

Lola is sad. She sits down. She puffs up her cheeks. Then she lets go.

Pop!

Ben stops. Ify stops. Sam stops.

“What was that?” they ask.

“It was me,” says Lola. Pop! Pop! Pop!

“We need a pop!” says Ben.

So Ben goes bam. Ify goes ting. Sam goes tap. And Lola goes pop!

Bam, ting, tap, POP!

Mum claps. Gran claps too. “That is the best band,” says Gran.

Lola grins. She did not need a pot. She had a pop!`,
    words: [
      { word: "band", meaning: "people who play music together" },
      { word: "puffs up", meaning: "fills with air" },
    ],
    questions: [
      ask("What does Ben hit?", ["a pot", "a cup", "a box"], "“Bam! Bam! Ben hits a pot.”"),
      ask(
        "Why is Lola sad?",
        ["She has no thing to hit.", "She has lost her big red hat.", "Ben says no to her."],
        "She looks and looks, but there is no pot, no cup and no sticks.",
      ),
      ask(
        "How does Lola make a pop?",
        ["with her cheeks", "with a stick", "with her big feet"],
        "She puffs up her cheeks. Then she lets go. Pop!",
      ),
      order(
        ["Lola runs in.", "Lola looks for a pot.", "Lola goes pop!"],
        "First she runs in, next she looks, and last she goes pop!",
      ),
      ask(
        "Gran claps. What does that tell us?",
        ["She likes the band.", "She wants to have a nap.", "She is cross."],
        "Gran says, “That is the best band.”",
      ),
    ],
  },
  "pip-cannot-nap": {
    text: `Pip is a little bat. The sun is up. It is time for bats to nap.

But Pip cannot nap.

Pip gets on a log. The log rolls. Bump!

“I cannot nap on a log,” says Pip.

Pip gets in a nest. The nest tips. Flop!

“I cannot nap in a nest,” says Pip.

Pip gets in the mud. The mud sucks at his feet. Glug!

“I cannot nap in the mud,” says Pip.

“Shut your eyes,” says a hen. Pip shuts his eyes. He still cannot nap.

“Count to ten,” says a frog. Pip gets to ten. He still cannot nap.

Pip flaps back to Mum. “I cannot nap!” he says.

Mum looks at Pip. Then she grins. “Pip,” she says, “which way up are you?”

“Oh!” says Pip.

Pip grips the branch with his feet. His head hangs down. He tucks in his wings.

“That is how bats nap,” says Mum.

But Pip does not hear her. Pip is having a nap.`,
    words: [
      { word: "grips", meaning: "holds on tight" },
      { word: "tucks in", meaning: "pulls in close" },
    ],
    questions: [
      ask("What is Pip?", ["a bat", "a hen", "a frog"], "“Pip is a little bat.”"),
      ask(
        "What does the log do?",
        ["It rolls.", "It pops.", "It sings."],
        "“The log rolls. Bump!”",
      ),
      ask(
        "What does the frog tell Pip to do?",
        ["Count to ten.", "Jump in the mud.", "Go to the shop."],
        "“Count to ten,” says a frog.",
      ),
      order(
        ["Pip gets on a log.", "Pip flaps back to Mum.", "Pip hangs down."],
        "Pip tries the log first. He hangs down at the end.",
      ),
      ask(
        "Why does Pip not hear Mum at the end?",
        ["He is having a nap.", "He is in the mud.", "Mum is far away."],
        "He is the right way for a bat at last, so he can nap.",
      ),
    ],
  },
  "mud-on-the-bus": {
    text: `It is a wet day. Bem has big red boots.

Splash! He jumps in the mud. Splash! He jumps in it again.

Then the bus comes. Bem gets on. He sits at the back.

Mr Dan, the bus man, looks back. There is mud on the step. There is mud on the mat. There is mud all the way to the back!

“Who did this?” asks Mr Dan.

No one says a thing.

Bem looks at his boots. He can hide them under his bag. He can say, “Not me.” But his tummy feels bad.

Bem gets up. “It was me,” he says. “I am sorry. I can fix it.”

Mr Dan gets a mop. Bem mops the step. He mops the mat. Kim helps him. They mop all the way to the back.

“Thank you for telling me,” says Mr Dan. “Do you want to ring the bell?”

Ding! Ding! The bus sets off.

The bus is clean. And Bem's tummy feels good.`,
    words: [
      { word: "mop", meaning: "a stick with soft threads for cleaning a floor" },
      { word: "hide", meaning: "put where no one can see" },
    ],
    questions: [
      ask(
        "What does Bem jump in?",
        ["the mud", "the bath", "a big box"],
        "“Splash! He jumps in the mud.”",
      ),
      ask(
        "Where does Bem sit on the bus?",
        ["at the back", "at the front", "on the step"],
        "“He sits at the back.” The mud goes all the way there.",
      ),
      ask(
        "Why does Bem's tummy feel bad?",
        ["He knows he made the mess.", "He ate too much.", "The bus is going much too fast."],
        "Bem has not told Mr Dan about the mud yet.",
      ),
      order(
        ["Bem jumps in mud.", "Bem says sorry.", "Bem rings the bell."],
        "The mud came first. The bell came last.",
      ),
      ask(
        "Why does Mr Dan let Bem ring the bell?",
        ["Bem told him the truth.", "Bem has very big red boots.", "The bell is broken."],
        "“Thank you for telling me,” says Mr Dan.",
      ),
    ],
  },
  "sock-number-six": {
    text: `Zara has six red socks. She pegs them on the line.

One, two, three, four, five, six.

Zara has her lunch. Then she looks at the line.

One, two, three, four, five.

Where is sock number six?

“Did you get my sock?” Zara asks Dad.

“Not me,” says Dad. “Look at my big feet!”

“Did you get my sock?” Zara asks the cat.

The cat licks its leg. It has no socks.

Then Zara sees a bit of red thread. It is on the grass. It goes past the bin. It goes under the shed.

Zara gets down and looks. “I see red!” she says.

It is sock number six! But now it is a bed. A small brown mouse is in it. She has five pink babies.

Zara does not grab the sock. “Shh,” she says. “You can have it.”

That night, it is cold. Zara puts on a red sock and a blue sock.

She thinks of the babies in the snug red bed. And she grins.`,
    words: [
      { word: "pegs", meaning: "clips wet clothes on a line to dry" },
      { word: "snug", meaning: "warm and cosy" },
    ],
    questions: [
      ask(
        "How many socks are on the line at the start?",
        ["six", "five", "ten"],
        "One, two, three, four, five, six.",
      ),
      ask(
        "What helps Zara to find the sock?",
        ["a bit of red thread", "the cat", "a big map from the shed"],
        "The thread goes past the bin and under the shed.",
      ),
      ask(
        "Who is in the sock?",
        ["a mouse and her babies", "the cat and her kittens", "Dad's big feet"],
        "A small brown mouse is in it with five pink babies.",
      ),
      ask(
        "The bed is “snug”. What does snug mean?",
        ["warm and cosy", "wet and cold", "big and loud"],
        "A snug bed is warm and cosy.",
      ),
      ask(
        "Why does Zara not grab the sock?",
        ["The babies need it.", "It is too muddy.", "It is not one of her socks."],
        "Zara is kind. She lets the mouse keep the bed.",
      ),
    ],
  },
  "dig-dot-dig": {
    text: `Dot is a dog. Dot loves to dig.

She digs by the gate. She digs by the wall. She digs in Gran's yard.

Dig, Dot, dig!

“No, Dot!” says Gran. “Look at my yard! It has ten holes in it!”

Dot stops. Her tail drops.

Obi looks at the ten holes. Then he looks at Gran's big bag. “What is in the bag?” he asks.

“Bits of yam,” says Gran. “I must plant them. But I must dig first, and my back is bad.”

Obi grins. “Gran! We have ten holes!”

So Obi drops a bit of yam in a hole. Gran pats the soil on top. They do it again and again. Ten holes. Ten bits of yam.

The sun comes. The rain comes. Up come the long green vines.

Then the yams are big. It is time to get them out.

“Who can dig them up?” asks Gran.

Dot jumps up. Her tail wags and wags.

“Dig, Dot, dig!” say Obi and Gran.`,
    words: [
      { word: "yam", meaning: "a big root that we cook and eat" },
      { word: "vines", meaning: "plants with long stems that climb" },
    ],
    questions: [
      ask("What does Dot love to do?", ["dig", "swim", "nap"], "“Dot loves to dig.”"),
      ask(
        "What is in Gran's bag?",
        ["bits of yam", "dog food", "red socks"],
        "“Bits of yam,” says Gran.",
      ),
      ask(
        "Why can Gran not dig?",
        ["Her back is bad.", "Her big bag is lost.", "It is night."],
        "Gran says, “My back is bad.”",
      ),
      order(
        ["Dot digs ten holes.", "Obi drops in the yam.", "Green vines come up."],
        "The holes came first, then the yam, and then the vines.",
      ),
      ask(
        "How does Gran feel about Dot's digging at the end?",
        ["She is glad of it.", "She is cross.", "She is scared of Dot."],
        "Now Gran asks Dot to dig. It is a big help!",
      ),
    ],
  },
};
