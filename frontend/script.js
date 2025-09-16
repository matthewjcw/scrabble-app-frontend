let selectedTile = null;
let selectedHandTile = null;
let boardState = Array(15).fill().map(() => Array(15).fill(''));
let handState = Array(7).fill('');

// Special tile positions (0-indexed)
const specialTiles = {
    'double-word': [
        [1, 1], [2, 2], [3, 3], [4, 4], [10, 10], [11, 11], [12, 12], [13, 13],
        [1, 13], [2, 12], [3, 11], [4, 10], [10, 4], [11, 3], [12, 2], [13, 1],
        [7, 0], [0, 7], [14, 7], [7, 14]
    ],
    'triple-word': [
        [0, 0], [7, 0], [14, 0], [0, 7], [14, 7], [0, 14], [7, 14], [14, 14]
    ],
    'double-letter': [
        [3, 0], [11, 0], [6, 2], [8, 2], [0, 3], [7, 3], [14, 3], [2, 6], [6, 6], [8, 6], [12, 6],
        [3, 7], [11, 7], [2, 8], [6, 8], [8, 8], [12, 8], [0, 11], [7, 11], [14, 11], [6, 12], [8, 12],
        [3, 14], [11, 14]
    ],
    'triple-letter': [
        [1, 5], [5, 1], [5, 5], [9, 1], [9, 5], [13, 5], [1, 9], [5, 9], [5, 13], [9, 9], [9, 13], [13, 9]
    ],
    'center': [[7, 7]]
};

// Returns a 2D array representing the board with score bonuses for each tile
// Each cell is an object: { bonus: 'center' | 'triple-word' | 'double-word' | 'triple-letter' | 'double-letter' | null }
function getBoardBonusArray() {
    const boardBonuses = Array(15).fill().map(() => Array(15).fill(null));
    for (let row = 0; row < 15; row++) {
        for (let col = 0; col < 15; col++) {
            let bonus = null;
            if (specialTiles['center'].some(p => p[0] === row && p[1] === col)) {
                bonus = 'center';
            } else if (specialTiles['triple-word'].some(p => p[0] === row && p[1] === col)) {
                bonus = 'triple-word';
            } else if (specialTiles['double-word'].some(p => p[0] === row && p[1] === col)) {
                bonus = 'double-word';
            } else if (specialTiles['triple-letter'].some(p => p[0] === row && p[1] === col)) {
                bonus = 'triple-letter';
            } else if (specialTiles['double-letter'].some(p => p[0] === row && p[1] === col)) {
                bonus = 'double-letter';
            }
            boardBonuses[row][col] = { bonus };
        }
    }
    return boardBonuses;
}

// Returns a 2D array of the current board letters ('' for empty, or the letter)
function getBoardLetterArray() {
    // Deep copy to avoid mutation
    return boardState.map(row => row.slice());
}

function createBoard() {
    const board = document.getElementById('scrabbleBoard');
    
    for (let row = 0; row < 15; row++) {
        for (let col = 0; col < 15; col++) {
            const tile = document.createElement('div');
            tile.className = 'tile';
            tile.dataset.row = row;
            tile.dataset.col = col;
            
            // Add special tile classes
            const pos = [row, col];
            if (specialTiles['center'].some(p => p[0] === row && p[1] === col)) {
                tile.classList.add('center');
                tile.innerHTML = '★';
            } else if (specialTiles['triple-word'].some(p => p[0] === row && p[1] === col)) {
                tile.classList.add('triple-word');
                tile.innerHTML = 'TW';
            } else if (specialTiles['double-word'].some(p => p[0] === row && p[1] === col)) {
                tile.classList.add('double-word');
                tile.innerHTML = 'DW';
            } else if (specialTiles['triple-letter'].some(p => p[0] === row && p[1] === col)) {
                tile.classList.add('triple-letter');
                tile.innerHTML = 'TL';
            } else if (specialTiles['double-letter'].some(p => p[0] === row && p[1] === col)) {
                tile.classList.add('double-letter');
                tile.innerHTML = 'DL';
            }
            
            tile.addEventListener('click', () => selectTile(tile, row, col));
            board.appendChild(tile);
        }
    }
}

function createPlayerHand() {
    const hand = document.getElementById('playerHand');
    
    for (let i = 0; i < 7; i++) {
        const handTile = document.createElement('div');
        handTile.className = 'hand-tile';
        handTile.dataset.index = i;
        handTile.textContent = '?';
        
        handTile.addEventListener('click', () => selectHandTile(handTile, i));
        hand.appendChild(handTile);
    }
}

function selectTile(tile, row, col) {
    // Remove previous selections
    if (selectedTile) {
        selectedTile.classList.remove('selected');
    }
    if (selectedHandTile) {
        selectedHandTile.classList.remove('selected');
        selectedHandTile = null;
    }
    
    selectedTile = tile;
    tile.classList.add('selected');
    
    updateStatus(`Selected board tile at position (${row + 1}, ${col + 1}). Type a letter to place it.`);
}

function selectHandTile(handTile, index) {
    // Remove previous selections
    if (selectedTile) {
        selectedTile.classList.remove('selected');
        selectedTile = null;
    }
    if (selectedHandTile) {
        selectedHandTile.classList.remove('selected');
    }
    
    selectedHandTile = handTile;
    handTile.classList.add('selected');
    
    updateStatus(`Selected hand tile ${index + 1}. Type a letter to set it.`);
}

function handleKeyPress(event) {
    // Handle board tile selection
    if (selectedTile) {
        const key = event.key.toUpperCase();
        
        // Handle arrow key navigation for board
        if (event.key === 'ArrowUp' || event.key === 'ArrowDown' || 
            event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            
            const currentRow = parseInt(selectedTile.dataset.row);
            const currentCol = parseInt(selectedTile.dataset.col);
            let newRow = currentRow;
            let newCol = currentCol;
            
            switch (event.key) {
                case 'ArrowUp':
                    newRow = Math.max(0, currentRow - 1);
                    break;
                case 'ArrowDown':
                    newRow = Math.min(14, currentRow + 1);
                    break;
                case 'ArrowLeft':
                    newCol = Math.max(0, currentCol - 1);
                    break;
                case 'ArrowRight':
                    newCol = Math.min(14, currentCol + 1);
                    break;
            }
            
            const newTile = document.querySelector(`[data-row="${newRow}"][data-col="${newCol}"]`);
            if (newTile) {
                selectTile(newTile, newRow, newCol);
            }
            return;
        }
        
        // Handle letter input for board
        if (/^[A-Z]$/.test(key)) {
            const row = parseInt(selectedTile.dataset.row);
            const col = parseInt(selectedTile.dataset.col);
            
            boardState[row][col] = key;
            selectedTile.textContent = key;
            selectedTile.classList.add('has-letter');
            selectedTile.classList.add('selected');
            
            updateStatus(`Letter '${key}' at position (${row + 1}, ${col + 1}). Type another letter to change it.`);
        } else if (event.key === 'Backspace' || event.key === 'Delete') {
            const row = parseInt(selectedTile.dataset.row);
            const col = parseInt(selectedTile.dataset.col);
            
            boardState[row][col] = '';
            selectedTile.textContent = '';
            selectedTile.classList.remove('has-letter');
            selectedTile.classList.add('selected');
            
            // Restore special tile labels
            if (specialTiles['center'].some(p => p[0] === row && p[1] === col)) {
                selectedTile.innerHTML = '★';
            } else if (specialTiles['triple-word'].some(p => p[0] === row && p[1] === col)) {
                selectedTile.innerHTML = 'TW';
            } else if (specialTiles['double-word'].some(p => p[0] === row && p[1] === col)) {
                selectedTile.innerHTML = 'DW';
            } else if (specialTiles['triple-letter'].some(p => p[0] === row && p[1] === col)) {
                selectedTile.innerHTML = 'TL';
            } else if (specialTiles['double-letter'].some(p => p[0] === row && p[1] === col)) {
                selectedTile.innerHTML = 'DL';
            }
            
            updateStatus('Cleared board tile. Type a letter to place it.');
        }
    }
    
    // Handle hand tile selection
    if (selectedHandTile) {
        const key = event.key.toUpperCase();
        
        // Handle arrow key navigation for hand
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            
            const currentIndex = parseInt(selectedHandTile.dataset.index);
            let newIndex = currentIndex;
            
            if (event.key === 'ArrowLeft') {
                newIndex = Math.max(0, currentIndex - 1);
            } else if (event.key === 'ArrowRight') {
                newIndex = Math.min(6, currentIndex + 1);
            }
            
            const newHandTile = document.querySelector(`[data-index="${newIndex}"]`);
            if (newHandTile) {
                selectHandTile(newHandTile, newIndex);
            }
            return;
        }
        
        // Handle letter input for hand
        if (/^[A-Z]$/.test(key)) {
            const index = parseInt(selectedHandTile.dataset.index);
            
            handState[index] = key;
            selectedHandTile.textContent = key;
            selectedHandTile.classList.add('has-letter');
            selectedHandTile.classList.add('selected');
            
            updateStatus(`Hand tile ${index + 1} set to '${key}'. Type another letter to change it.`);
        } else if (event.key === 'Backspace' || event.key === 'Delete') {
            const index = parseInt(selectedHandTile.dataset.index);
            
            handState[index] = '';
            selectedHandTile.textContent = '?';
            selectedHandTile.classList.remove('has-letter');
            selectedHandTile.classList.add('selected');
            
            updateStatus('Cleared hand tile. Type a letter to set it.');
        }
    }
}

function clearBoard() {
    if (confirm('Are you sure you want to clear the entire board?')) {
        const tiles = document.querySelectorAll('.tile');
        tiles.forEach(tile => {
            tile.textContent = '';
            tile.classList.remove('has-letter', 'selected');
            
            // Restore special tile labels
            const row = parseInt(tile.dataset.row);
            const col = parseInt(tile.dataset.col);
            
            if (specialTiles['center'].some(p => p[0] === row && p[1] === col)) {
                tile.innerHTML = '★';
            } else if (specialTiles['triple-word'].some(p => p[0] === row && p[1] === col)) {
                tile.innerHTML = 'TW';
            } else if (specialTiles['double-word'].some(p => p[0] === row && p[1] === col)) {
                tile.innerHTML = 'DW';
            } else if (specialTiles['triple-letter'].some(p => p[0] === row && p[1] === col)) {
                tile.innerHTML = 'TL';
            } else if (specialTiles['double-letter'].some(p => p[0] === row && p[1] === col)) {
                tile.innerHTML = 'DL';
            }
        });
        
        boardState = Array(15).fill().map(() => Array(15).fill(''));
        selectedTile = null;
        updateStatus('Board cleared!');
    }
}

function analyzeBoard() {
    const letters = boardState.flat().filter(letter => letter !== '');
    const handLetters = handState.filter(letter => letter !== '');
    
    if (letters.length === 0) {
        updateStatus('No letters on the board to analyze!');
        return;
    }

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

    callScrabbleApi(body)
      .then(response => {
        alert(`Response: ${JSON.stringify(response)}`);
      })
      .catch(error => {
        console.error('Error:', error);
      });

    //updateStatus(`AI analysis feature coming soon! Board has ${letters.length} letters, hand has ${handLetters.length} letters.`);
}

function updateStatus(message) {
    document.getElementById('status').textContent = message;
}

// Initialize the board when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    createBoard();
    createPlayerHand();
    
    // Add global keyboard listener
    document.addEventListener('keydown', handleKeyPress);
    
    updateStatus('Scrabble board ready! Click on a tile and type a letter to place it.');
});
