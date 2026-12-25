class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let ans = 0;
        let map = {};
        nums.map((item) => {
            map[item] = 1;
        });
        nums.map((item) => {
            let le=0;
            let curr=item;
            while(map[curr]){
                le++;
                curr++
            }
            if(le>ans)ans=le
        });
        return ans;
    }
}
