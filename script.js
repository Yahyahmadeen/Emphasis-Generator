const words = ["amazing", "power", "focus", "energy", "victory", "passion", "impact"];
const sentences = [
  "You can do it!",
  "Never give up.",
  "Push through the pain!",
  "Success is near!",
  "Believe in your power."
];
const paragraphs = [
  "The journey to greatness starts with a single step. Make it count. Focus. Grind. Win. There is no stopping a determined soul.",
  "Everything you want is on the other side of consistency. Rise with passion, move with intention, and end with success!",
  "Strong minds, fierce hearts, unbreakable spirits. You're built for more. Built to last. Built to lead."
];

function emphasize(text) {
  const styles = [
    txt => txt.toUpperCase(),
    txt => `<strong>${txt}</strong>`,
    txt => txt + "!!!",
    txt => `<span style="color:red;">${txt}</span>`
  ];
  const randomStyle = styles[Math.floor(Math.random() * styles.length)];
  return randomStyle(text);
}

function generateWord() {
  const word = words[Math.floor(Math.random() * words.length)];
  document.getElementById("output").innerHTML = emphasize(word);
}

function generateSentence() {
  const sentence = sentences[Math.floor(Math.random() * sentences.length)];
  document.getElementById("output").innerHTML = emphasize(sentence);
}

function generateParagraph() {
  const paragraph = paragraphs[Math.floor(Math.random() * paragraphs.length)];
  document.getElementById("output").innerHTML = emphasize(paragraph);
}
