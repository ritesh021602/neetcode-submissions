class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let init = 0
        let ans = 0;
        let existMap = {}
        Array.from(s).forEach((item, index) => {
            if (existMap.hasOwnProperty(item)) {
                let length = index - init
                if( existMap[item]+1>init)init = existMap[item]+1;
                ans = Math.max(ans, length)
            }
            existMap[item] = index
        })
        ans = Math.max(ans,s.length-init)
        return ans
    }
}
