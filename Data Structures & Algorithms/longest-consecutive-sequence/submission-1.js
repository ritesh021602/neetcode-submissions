class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let ans = 0;
        let hashMap = {}
        nums.forEach((item)=>{
            hashMap[item] =1;
        })
        nums.forEach((item)=>{
            let res = 1;
            while(hashMap[item +1]){
                item++;
                res++;
            }
            if(res>ans)ans = res;
            
        })
        return ans;
    }
}
