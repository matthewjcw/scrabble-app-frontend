/*let playerHand = Array.from(document.getElementById("playerHand").children);
const body = 

export async function getOptimalPlay(playerHand, getBoardLetterArray, getBoardBonusArray) {
  try {
    const res = await fetch("/api/player-hand", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ hand: playerHand, board: getBoardLetterArray(), bonuses: getBoardBonusArray() })
    });

    if (!res.ok) {
      throw new Error("Backend request failed");
    }

    const data = await res.json();
    return data.message; // whatever the backend sends back
  } catch (err) {
    console.error("Error sending player hand:", err);
    return "Error sending hand";
  }
}*/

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

async function callScrabbleApi(body) {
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

    return await res.json(); // parsed JSON from Lambda
  } catch (err) {
    console.error("Error calling Scrabble API:", err);
    throw err; // re-throw so caller can handle
  }
}