class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let res = []
        let low = 0;
        let high = numbers.length-1;
        while(high>low){
            if(numbers[high]+numbers[low]===target){
                return [low+1,high+1]
            }
            else if(numbers[high]+numbers[low]>target){
             high--;
            }
           else  low++;
           
        }
        return res;
    }
}
