// qa-a11y — top-up
QB["qa-a11y"] = (QB["qa-a11y"] || []).concat([
[
"Screen Readers",
"How do you test with screen readers?",
"**Why they ask:** core skill.\n\n**Answer:**\n\"I use NVDA or JAWS on Windows and VoiceOver on Mac and iOS, navigate by headings, links and forms, check labels and announcements, and complete key tasks without a mouse.\"\n\nTip: Complete tasks, not just pages.",
"B",
"M",
null,
{
"f": [
"Which screen reader is most used?",
"JAWS and NVDA on desktop, VoiceOver on mobile."
]
}
],
[
"Color",
"How do you test color contrast?",
"**Why they ask:** visual accessibility.\n\n**Answer:**\n\"Check text contrast against WCAG: 4.5:1 for normal text and 3:1 for large text, using tools like contrast checkers. Also ensure information isn't conveyed by color alone.\"\n\nTip: Not color alone.",
"B",
"E",
null,
{
"f": [
"What is large text in WCAG?",
"18 point or 14 point bold and above."
]
}
],
[
"Keyboard",
"What do you check in keyboard testing?",
"**Why they ask:** keyboard access.\n\n**Answer:**\n\"All functions work with keyboard, focus order is logical, focus is visible, no keyboard traps, and skip links exist for repeated navigation.\"\n\nTip: No keyboard traps.",
"B",
"E",
null,
{
"f": [
"What is a keyboard trap?",
"When focus gets stuck in a component and can't move away."
]
}
],
[
"Process",
"How do you build accessibility into the development process?",
"**Why they ask:** shift-left.\n\n**Answer:**\n\"Accessibility acceptance criteria in stories, design reviews, automated checks in CI, manual testing before release, and training for developers.\"\n\nTip: Acceptance criteria.",
"B",
"M",
null,
{
"f": [
"Which automated tool do you use?",
"axe or Lighthouse, knowing they catch only part of issues."
]
}
]
]);
