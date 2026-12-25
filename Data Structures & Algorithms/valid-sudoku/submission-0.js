class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        let cols = []
        let rows = []
        let boxes = []
        for(let i=0;i<9;i++){
            cols[i] =new Set();
            rows[i] =new Set();
            boxes[i] =new Set();
        }
        for(let r=0;r<9;r++){
           for(let c=0;c<9;c++){
           let item = board[r][c]
           if(item===".")continue ;
           let box = Math.floor(r/3) *3 + Math.floor(c/3);
           if(cols[c].has(item) || rows[r].has(item) || boxes[box].has(item))return false;
           cols[c].add(item)
           rows[r].add(item)
           boxes[box].add(item)
        }
        
        }
        return true;
    }
}
