class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let ans = 0;
        for (let i = 0; i < heights.length; i++) {
            for (let j = i + 1; j < heights.length; j++) {
                let considerdHeight = Math.min(heights[i],heights[j])
                let length = j-i;
                let tempHeight = considerdHeight * length;
                ans = Math.max(tempHeight,ans)
            }
        }
         return ans;
    }
   
}
