class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let zeroCount = 0;
        let product = 1;
        nums.forEach((item) => {
            if (item) {
                product = product * item;
            } else zeroCount++;
        });
        let ans = [];
        nums.forEach((item) => {
            if (item) {
                if (zeroCount > 0) {
                    ans.push(0);
                } else {
                    let temp = product / item;
                    ans.push(temp);
                }
            } else {
                if (zeroCount > 1) {
                    ans.push(0);
                } else {
                    ans.push(product)
                }
            }
        });
        return ans;
    }
}
