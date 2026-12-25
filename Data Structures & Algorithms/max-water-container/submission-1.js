class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(height) {
        let ans = 0;
        let left = 0;
        let right = height.length - 1;
        while (right > left) {
            let considerdHeight = Math.min(height[left], height[right]);
            let considerdLength = right - left;
            let tempHeight = considerdHeight * considerdLength;
            ans = Math.max(ans,tempHeight)
            if(height[left]>height[right])right--;
            else left++
        }
        return ans;
    }

}
