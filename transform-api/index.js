const express = require("express");
const app = express();

app.use(express.json()); 

app.post("/api/transform", (req, res) => {
    const { sentence } = req.body;

    if (!sentence) {
        return res.status(400).json({ error: "Sentence is required" });
    }

    // Split into words
    const words = sentence.split(" ");

    // Word count
    const word_count = words.length;

    // Unique words 
    let unique_words = [];
    for (let word of words) {
        let lower = word.toLowerCase();
        if (!unique_words.includes(lower)) {
            unique_words.push(lower);
        }
    }

    // Reverse the sentence
    const reversed_sentence = words.reverse().join(" ");

    // Send response
    res.json({
        word_count,
        unique_words,
        reversed_sentence
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
