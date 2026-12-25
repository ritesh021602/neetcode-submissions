class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        let length = board.length;
         for (let row = 0; row < length; row++) {

            let rowMap = {};

            for (let col = 0; col < length; col++) {

                let item = board[row][col];

                if (item === ".") continue;

                if (rowMap[item]) return false;

                rowMap[item] = 1;
            }
        }
        
        for (let col = 0; col < length; col++) {
            let colMap = {};
            for (let row = 0; row < length; row++) {
                let item = board[row][col];
                if (item !== ".") {
                    if (colMap[item]) return false;
                    else colMap[item] = 1;
                }
            }
        }
        let finalMap = {};
        for (let row = 0; row < length; row++) {
            for (let col = 0; col < length; col++) {
                let item = board[row][col];
                let key = Math.floor(row / 3)+"_" + Math.floor(col / 3)+"_" + item;
                if (item !== ".") {
                    if (finalMap[key]) return false;
                    else finalMap[key] = 1;
                }
            }
        }
        return true;
    }
}
