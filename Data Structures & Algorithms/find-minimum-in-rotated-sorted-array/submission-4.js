class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */

    findMin(nums) {
     const binaryFind = ()=>{
        let low = 0;
        let  high = nums.length-1;
        if(nums[high]>=nums[low])return nums[low]
        while(high>low){
            let sum = high+low
            let mid=Math.floor(sum/2)
            if(nums[mid]<=nums[high])high=mid
            else low = mid+1;
        }
        return nums[low]
     }
     return  binaryFind()
    }
}
