let tokenizer = null;
let lastEncodedTokens = [];

function createTokenizer() {
  return {
    vocab: new Map(),
    reverseVocab: new Map(),
    specialTokens: { BOS: 0, EOS: 1, UNK: 2, PAD: 3, MASK: 4 },
    vocabSize: 5,
    mergeRules: new Map(),
    colors: [
      "#06ad5f",
      "#012b50",
      "#ff6b6b",
      "#4ecdc4",
      "#45b7d1",
      "#96ceb4",
      "#ffeaa7",
      "#dda0dd",
      "#98d8c8",
      "#fd79a8",
    ],

    init() {
      Object.entries(this.specialTokens).forEach(([token, id]) => {
        this.vocab.set(token, id);
        this.reverseVocab.set(id, token);
      });
    },

    preprocessText(text) {
      const words = text
        .toLowerCase()
        .replace(/[^\w\s]/g, " ")
        .split(/\s+/)
        .filter((word) => word.length > 0);

      const wordCounts = {};
      words.forEach((word) => {
        wordCounts[word] = (wordCounts[word] || 0) + 1;
      });
      return Object.keys(wordCounts);
    },

    learnVocab(text, maxVocab = 500) {
      const words = this.preprocessText(text);

      const chars = new Set();
      words.forEach((word) => {
        for (let char of word) chars.add(char);
      });

      chars.forEach((char) => {
        if (!this.vocab.has(char)) {
          this.vocab.set(char, this.vocabSize);
          this.reverseVocab.set(this.vocabSize, char);
          this.vocabSize++;
        }
      });

      let wordTokens = words.map((word) =>
        word.split("").map((char) => this.vocab.get(char))
      );

      while (this.vocabSize < maxVocab) {
        const pairs = this.countPairs(wordTokens);
        if (pairs.size === 0) break;

        const bestPair = this.getBestPair(pairs);
        if (!bestPair) break;

        const newToken = this.vocabSize;
        const mergeString =
          this.reverseVocab.get(bestPair[0]) +
          this.reverseVocab.get(bestPair[1]);

        this.vocab.set(mergeString, newToken);
        this.reverseVocab.set(newToken, mergeString);
        this.mergeRules.set(`${bestPair[0]},${bestPair[1]}`, newToken);

        wordTokens = this.mergePair(wordTokens, bestPair, newToken);
        this.vocabSize++;
      }
    },

    countPairs(wordTokens) {
      const pairs = new Map();
      wordTokens.forEach((tokens) => {
        for (let i = 0; i < tokens.length - 1; i++) {
          const pair = `${tokens[i]},${tokens[i + 1]}`;
          pairs.set(pair, (pairs.get(pair) || 0) + 1);
        }
      });
      return pairs;
    },

    getBestPair(pairs) {
      let maxCount = 0;
      let bestPair = null;
      pairs.forEach((count, pair) => {
        if (count > maxCount) {
          maxCount = count;
          bestPair = pair.split(",").map(Number);
        }
      });
      return bestPair;
    },

    mergePair(wordTokens, pair, newToken) {
      return wordTokens.map((tokens) => {
        const newTokens = [];
        let i = 0;
        while (i < tokens.length) {
          if (
            i < tokens.length - 1 &&
            tokens[i] === pair[0] &&
            tokens[i + 1] === pair[1]
          ) {
            newTokens.push(newToken);
            i += 2;
          } else {
            newTokens.push(tokens[i]);
            i++;
          }
        }
        return newTokens;
      });
    },

    encode(text) {
      let tokens = [this.specialTokens.BOS];

      const words = text
        .toLowerCase()
        .replace(/[^\w\s]/g, " ")
        .split(/\s+/)
        .filter((word) => word.length > 0);

      words.forEach((word, index) => {
        const wordTokens = this.encodeWord(word);
        tokens.push(...wordTokens);

        if (index < words.length - 1) {
          tokens.push(this.vocab.get(" ") || this.vocabSize);
        }
      });

      tokens.push(this.specialTokens.EOS);
      return tokens;
    },

    encodeWord(word) {
      let tokens = word
        .split("")
        .map((char) => this.vocab.get(char) || this.specialTokens.UNK);

      let changed = true;
      while (changed) {
        changed = false;
        for (let i = 0; i < tokens.length - 1; i++) {
          const pairKey = `${tokens[i]},${tokens[i + 1]}`;
          if (this.mergeRules.has(pairKey)) {
            const newToken = this.mergeRules.get(pairKey);
            tokens = [...tokens.slice(0, i), newToken, ...tokens.slice(i + 2)];
            changed = true;
            break;
          }
        }
      }
      return tokens;
    },

    decode(tokens) {
      let result = [];
      let currentWord = "";

      for (let token of tokens) {
        const tokenStr = this.reverseVocab.get(token);

        if (!tokenStr || ["BOS", "EOS", "PAD"].includes(tokenStr)) {
          continue;
        }

        if (tokenStr === "UNK") {
          currentWord += "[UNK]";
        } else if (tokenStr === " ") {
          if (currentWord) {
            result.push(currentWord);
            currentWord = "";
          }
        } else {
          currentWord += tokenStr;
        }
      }

      if (currentWord) {
        result.push(currentWord);
      }

      return result.join(" ");
    },

    displayTokens(tokens) {
      const container = document.getElementById("tokens");
      container.innerHTML = "";

      tokens.forEach((token, index) => {
        const span = document.createElement("span");
        span.className = "token";

        const color = this.colors[index % this.colors.length];
        span.style.color = color;
        span.style.borderColor = color + "40";
        span.style.background = color + "10";

        const tokenStr = this.reverseVocab.get(token) || "UNK";
        span.textContent = `${token}:${tokenStr}`;

        container.appendChild(span);
      });
    },
  };
}

function trainTokenizer() {
  const text = document.getElementById("trainingText").value;
  if (!text.trim()) {
    alert("Please enter training text");
    return;
  }

  const loader = document.getElementById("trainingLoader");
  loader.style.display = "block";

  setTimeout(() => {
    tokenizer = createTokenizer();
    tokenizer.init();
    tokenizer.learnVocab(text, 500);
    loader.style.display = "none";
    alert("Model trained successfully!");
  }, 1500);
}

function loadExample() {
const example = `In the world of code, chai is the unofficial API for creativity. 
Hitesh Choudhary brews logic like a master craftsman, while Piyush Garg deploys ideas with the precision of a DevOps pipeline 
and the imagination of a GenAI architect. 
Every line of code is a story, every commit a milestone, and every token a piece of the bigger picture. 
A tokenizer doesn't just break text—it maps the chaos of human language into the order of machine understanding. 
From chai-fueled brainstorming to AI-powered automation, the future is already compiling.`;
  document.getElementById("trainingText").value = example;
}

function encodeText() {
  if (!tokenizer) {
    alert("Please train the model first");
    return;
  }

  const text = document.getElementById("inputText").value;
  if (!text.trim()) {
    alert("Please enter text to encode");
    return;
  }

  const tokens = tokenizer.encode(text);
  lastEncodedTokens = tokens;
  tokenizer.displayTokens(tokens);
}

function copyTokens() {
  if (lastEncodedTokens.length === 0) {
    alert("Please encode some text first");
    return;
  }

  const tokenString = lastEncodedTokens.join(",");
  navigator.clipboard.writeText(tokenString).then(() => {
    alert("Tokens copied to clipboard!");
  });
}

function decodeTokens() {
  if (!tokenizer) {
    alert("Please train the model first");
    return;
  }

  if (lastEncodedTokens.length === 0) {
    alert("Please encode some text first");
    return;
  }

  const decoded = tokenizer.decode(lastEncodedTokens);
  document.getElementById("decoded").textContent = decoded;
}

function decodeFromInput() {
  if (!tokenizer) {
    alert("Please train the model first");
    return;
  }

  const input = document.getElementById("decodeInput").value.trim();
  if (!input) {
    alert("Please enter tokens to decode");
    return;
  }

  try {
    const tokens = input
      .split(",")
      .map((t) => parseInt(t.trim()))
      .filter((t) => !isNaN(t));
    if (tokens.length === 0) {
      alert("Please enter valid comma-separated numbers");
      return;
    }

    const decoded = tokenizer.decode(tokens);
    document.getElementById("decoded").textContent = decoded;
  } catch (error) {
    alert("Invalid token format. Please use comma-separated numbers.");
  }
}

// Auto-initialize
window.onload = function () {
  loadExample();
  setTimeout(() => {
    trainTokenizer();
    document.getElementById("inputText").value =
      "Hello world! This is amazing technology.";
    setTimeout(() => encodeText(), 2000);
  }, 100);
};
