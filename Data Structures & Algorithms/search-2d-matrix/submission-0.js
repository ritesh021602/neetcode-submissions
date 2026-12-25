class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        let binary = function (nums, target) { 
            let low=0;
            let high=nums.length-1;
            while(high>=low){
                let sum = high+low;
                let middle=Math.floor(sum/2)
                if(nums[middle]===target)return true
                else if(nums[middle]>target)high=middle-1;
                else low=middle+1;
            }
            return false;
        }
        for(const nums of matrix){
             if(nums[0]<=target && target<=nums[nums.length-1])return binary(nums,target)
        }
       
       return false;
    }
}
