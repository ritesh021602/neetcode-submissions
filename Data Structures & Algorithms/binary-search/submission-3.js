class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let ans =-1;
        let low = 0 ;
        let high = nums.length-1;
        while(high>=low){
            let sum = high+low
            let middle = Math.floor(sum/2);
            if(nums[middle]===target)return middle;
            else if(nums[middle]>target)high=middle-1;
            else low =middle+1;
        }
        return -1;
    }
}
