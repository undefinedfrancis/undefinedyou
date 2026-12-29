const english = {
  daidai: {
    title: "DaiDai Ledger",
    desc: [
      "Managing game accounts for clients? See which daily tasks are due, who needs an update, and what you’re still owed.",
      "One client, two accounts. On the first, you run the same route every day. On the second, you need to collect a set number of items by the end of the month. DaiDai Ledger keeps both jobs under the same client, each with its own schedule, tasks, and agreed fee.",
      "Check off a daily run when you finish it. For a longer collection goal, log how many items you picked up today. DaiDai Ledger uses each game’s daily reset time to credit late-night runs to the right day.",
      "When it’s time to update your client, choose a date range to see completed tasks and progress toward each goal. Add screenshots and a note, then preview the report and share it as an image. Next time, reuse the layout with the latest figures.",
      "When a deposit comes in, record the amount and the date you received it. The balance stays open until the client pays in full. At the end of the month, you can see how many jobs you took on, how much you actually received, and which clients still owe you money."
    ]
  },
  puji: {
    title: "Puji",
    desc: [
      "An offline Android app that helps small shop owners track stock, record sales, and see what needs reordering.",
      "In version 1.1.1, you can scan a barcode to add a product, log deliveries and sales, and get alerts when stock runs low. Search past transactions or export your inventory and stock movements as CSV files."
    ]
  },
  tierlab: {
    title: "TierLab",
    desc: [
      "A tier list maker for players and streamers. Drag characters into tiers, build a lineup, and share the result as an image.",
      "Writing a guide? Pick characters from the roster and build a team for each stage. TierLab saves your lists and teams locally for each game. You can back them up and revise your rankings when the next patch drops."
    ]
  },
  proofpad: {
    title: "ProofPad",
    desc: [
      "A math notebook for iPad and iPhone. Write out a derivation, typeset equations, plot functions, and check your work offline.",
      "For an integral, you might work through a substitution with Apple Pencil, then use SymPy to check your antiderivative or plot the curve. The computer algebra engine runs on your device. If a step still puzzles you, ask the AI assistant to walk you through it."
    ]
  },
  jian: {
    title: "Jian",
    desc: [
      "A Markdown journal for writing in Chinese on iPhone. Jot down a thought, a checklist, or a snippet of code.",
      "Jian saves your work on your phone whenever you pause typing. Browse by month, mark favorites, or find an old draft using just a phrase you remember. Each entry is a plain UTF-8 text file, so you can import drafts from Files and keep writing in any editor."
    ]
  },
  professor: {
    title: "Professor",
    desc: [
      "A study companion for DeepSeek Harness that keeps lecture notes, questions, and worked examples together by course.",
      "Extract text from scanned handouts with on-device OCR, then ask follow-up questions about the passage you’re reading. Switch to Socratic questioning or exam review, and use LaTeX to typeset your derivations. The beta runs on Macs with Apple silicon."
    ]
  }
};

export function localizeProject(project, locale) {
  const copy = locale === "en" && english[project.slug];
  return copy ? { ...project, ...copy } : project;
}
