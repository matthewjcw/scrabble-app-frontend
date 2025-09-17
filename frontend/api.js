import { GEMINI_API_KEY } from './config.js';

const url = 'https://a7i0eqwoh2.execute-api.us-east-2.amazonaws.com/default/scrabbleLambdaFunction';

const body = {
  playerHand: ["R", "A", "F", "E", null, "S", "T"],
  tilesOnBoard: [
    [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,"H",null,null,null,null,null,null,null],
    [null,null,null,null,null,null,"C","A","T",null,null,null,null,null,null],
    [null,null,null,null,null,null,null,"P",null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,"P","O","T",null,null,null,null,null],
    [null,null,null,null,null,null,null,"Y",null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
  ]
};

export async function callScrabbleApi(body) {
  const url = "https://a7i0eqwoh2.execute-api.us-east-2.amazonaws.com/default/scrabbleLambdaFunction";

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": GEMINI_API_KEY
      },
      body: JSON.stringify(body)
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status} - ${await res.text()}`);
    }

    return await res.json(); 
  } catch (err) {
    console.error("Error calling Scrabble API:", err);
    throw err;
  }
}