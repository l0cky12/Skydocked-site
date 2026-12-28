export const examples = [
  {
    id: "dr-eggbot",
    name: "Dr. Eggbot",
    color: "#ffbd64",
    greeting: "What would you like your bot to do?",
    prompt: "Draft replies to customer emails.",
    answer: "Should it send the replies or leave them for you to review?",
    choices: [
      {
        question: "Save drafts for me to review.",
        reply:
          "Here’s a first draft for your bot. Read the customer’s message and draft a short reply. Flag missing details. Never send the email.",
      },
      {
        question: "Can it write like me?",
        reply: "Yes. Give it an example of your usual tone and a few words to avoid.",
      },
    ],
  },
  {
    id: "juno",
    name: "Juno",
    color: "#ff478e",
    greeting: "Where are we headed?",
    prompt: "Which night train gets to the coast before 8?",
    answer: "The Meridian leaves at 10:15 PM and arrives at 7:40 AM. Do you want a reminder to book it?",
    choices: [
      {
        question: "Remind me on Friday.",
        reply: "I’d remind you on Friday at 9 AM. This example won’t create a real reminder.",
      },
      {
        question: "How long is the trip?",
        reply: "Nine hours and 25 minutes. You arrive 20 minutes before 8.",
      },
    ],
  },
  {
    id: "quill",
    name: "Quill",
    color: "#ae78ff",
    greeting: "I’ve got yesterday’s design notes. What would you like to know?",
    prompt: "What did we decide about the poster?",
    answer:
      "Use the lighthouse photo and print an A3 proof by Friday. The team still needs to check the blue ink.",
    choices: [
      {
        question: "Make a checklist.",
        reply:
          "□ Place the lighthouse photo.\n□ Check the blue ink on recycled paper.\n□ Print an A3 proof by Friday.",
      },
      {
        question: "What’s still open?",
        reply: "The team hasn’t picked a shade of blue yet.",
      },
    ],
  },
  {
    id: "sprocket",
    name: "Sprocket",
    color: "#ff8127",
    greeting: "I have a sample change to the tide parser.",
    prompt: "Can you check the date change?",
    answer: "It uses system time. I’d test the midnight case. Allow the simulated test?",
    choices: [
      {
        question: "Allow test",
        reply: "The sample test found a problem. At 12:01 AM, the parser still reports yesterday’s date.",
      },
      {
        question: "Deny test",
        reply: "I skipped the test. You can still review the code.",
      },
    ],
  },
  {
    id: "tally",
    name: "Tally",
    color: "#539cff",
    greeting: "I can compare the two sample statements.",
    prompt: "Why are my bills higher?",
    answer:
      "Your total rose by $38. Internet went up $15, the gym added $14 for a locker and cloud storage rose $9.",
    choices: [
      {
        question: "What can I cut?",
        reply: "You’re using 36 GB. The old 50 GB plan would still fit and save $9 a month.",
      },
      {
        question: "How much is that a year?",
        reply: "At the new rates, you’d spend $456 more per year.",
      },
    ],
  },
  {
    id: "fern",
    name: "Fern",
    color: "#46cfbf",
    greeting: "Which plant needs a little help?",
    prompt: "My basil looks droopy.",
    answer: "Check the top inch of soil first. Does it feel dry or damp?",
    choices: [
      {
        question: "It’s dry.",
        reply: "Water the soil until a little drains out. Empty the saucer and check again tomorrow.",
      },
      {
        question: "It’s damp.",
        reply: "Hold off on watering. Make sure the pot drains and give it plenty of light.",
      },
    ],
  },
];
export type Example = (typeof examples)[number];
