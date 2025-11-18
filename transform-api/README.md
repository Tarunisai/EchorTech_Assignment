# Transform API

## A simple Node.js Express API with one endpoint that processes a sentence and returns:

### Total word count

### Unique words (case-insensitive)

### Reversed sentence

## Setup
`npm install`
`node index.js`


## Server runs at:

[http://localhost:3000]

## Endpoint
POST /api/transform

## Request Body
{ "sentence": "I love working with JavaScript and Node.js" }

## Response
{
  "word_count": 7,
  "unique_words": ["i","love","working","with","javascript","and","node.js"],
  "reversed_sentence": "Node.js and JavaScript with working love I"
}