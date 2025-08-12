# DevTokenizer 

## ✨ Features

- **Interactive Training**: Train your tokenizer with custom text corpus
- **Real-time Encoding/Decoding**: Instant text-to-token conversion
- **Visual Token Display**: Color-coded tokens with hover effects
- **Copy/Paste Functionality**: Easy token sharing and testing
- **Special Token Support**: BOS, EOS, UNK, PAD, and MASK tokens

## 🚀 Live Demo

Open `index.html` in your browser to start using DevTokenizer immediately.

## 📋 How It Works

### 1. Train the Model

```
Enter your training corpus → Click "Train Model" → Wait for completion
```

### 2. Encode Text

```
Input text → Click "Encode" → View colored tokens → Copy if needed
```

### 3. Decode Tokens

```
Paste token IDs → Click "Decode" → View reconstructed text
```

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Algorithm**: Custom Byte-Pair Encoding (BPE)
- **Styling**: CSS Variables, Grid, Flexbox
- **Fonts**: Inter (Google Fonts)
- **Icons**: Text-based minimalist design

## 📁 Project Structure

```
DevTokenizer/
├── index.html          # Main HTML file
├── styles.css          # CSS styling and animations
├── script.js           # Core tokenizer logic
└── README.md          # Project documentation
```

## 🔧 Installation

1. **Clone or Download**

   ```bash
   git clone <repository-url>
   cd DevTokenizer
   ```

2. **Open in Browser**

   ```bash
   # Simply open index.html in any modern browser
   open index.html
   ```

3. **Or use Live Server** (Optional)

   ```bash
   # If using VS Code with Live Server extension
   Right-click index.html → "Open with Live Server"
   ```

## 💡 Usage Examples

### Basic Text Encoding

```javascript
// Input: "Hello world! This is amazing technology."
// Output: Colored tokens like [0:BOS, 5:h, 6:e, 7:l, 8:l, 9:o, ...]
```

### Custom Training Corpus

```javascript
// Example training text
const corpus = `
In the world of code, chai is the unofficial API for creativity.
Deep learning and neural networks revolutionize AI applications.
Tokenization breaks text into meaningful units for processing.
`;
```

### Token Copying & Pasting

```javascript
// Copy encoded tokens: "0,15,23,45,67,89,1"
// Paste in decode input to reconstruct original text
```

## 🎨 UI Features

- **Animated Grid Background**: Moving pattern overlay
- **Hover Effects**: Cards lift and glow on interaction
- **Color-coded Tokens**: Each token gets a unique color
- **Loading Animations**: Smooth spinner during training
- **Gradient Text**: Modern typography with gradients
- **Glass Morphism**: Translucent card effects

## 🔍 Algorithm Details

### Byte-Pair Encoding Process

1. **Character Vocabulary**: Initialize with individual characters
2. **Pair Counting**: Count adjacent character pairs in corpus
3. **Best Pair Selection**: Find most frequent pair
4. **Vocabulary Expansion**: Merge best pair into new token
5. **Iteration**: Repeat until vocabulary limit reached

### Special Tokens

TokenIDPurposeBOS0Beginning of SequenceEOS1End of SequenceUNK2Unknown/Out-of-vocabularyPAD3Padding for batchingMASK4Masked language modeling

## 🎯 Key Functions

### Core Tokenizer Methods

```javascript
tokenizer.learnVocab(text, maxVocab)  // Train on corpus
tokenizer.encode(text)                // Text → Token IDs
tokenizer.decode(tokens)              // Token IDs → Text
tokenizer.displayTokens(tokens)       // Visual rendering
```

### UI Interaction Functions

```javascript
trainTokenizer()      // Handle training process
encodeText()         // Encode user input
decodeTokens()       // Decode from encoded tokens
copyTokens()         // Copy tokens to clipboard
```

## 🎨 Customization

### Color Scheme

```css
:root {
  --accent-primary: #06ad5f;    /* Green accent */
  --accent-secondary: #012b50;  /* Blue accent */
  --bg-primary: #0a0a0a;        /* Dark background */
}
```

### Token Colors

```javascript
colors: [
  "#06ad5f", "#012b50", "#ff6b6b", 
  "#4ecdc4", "#45b7d1", "#96ceb4"
]
```

## 🚀 Performance

- **Training**: \~1.5s for 500-word corpus
- **Encoding**: Real-time for typical sentences
- **Memory**: Efficient Map-based vocabulary storage
- **Rendering**: Smooth animations with CSS transitions
- 

---