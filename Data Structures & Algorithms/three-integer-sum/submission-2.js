class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums.sort((a, b) => a - b);
        let res = [];

        for (let i = 0; i < nums.length - 2; i++) {
            // skip duplicate i
            if (i > 0 && nums[i] === nums[i - 1]) continue;

            let low = i + 1;
            let high = nums.length - 1;

            while (low < high) {
                let sum = nums[i] + nums[low] + nums[high];

                if (sum === 0) {
                    res.push([nums[i], nums[low], nums[high]]);
                    low++;
                    high--;

                    // skip duplicates
                    while (low < high && nums[low] === nums[low - 1]) low++;
                    while (low < high && nums[high] === nums[high + 1]) high--;
                } 
                else if (sum > 0) {
                    high--;
                } 
                else {
                    low++;
                }
            }
        }

        return res;
    }
}
