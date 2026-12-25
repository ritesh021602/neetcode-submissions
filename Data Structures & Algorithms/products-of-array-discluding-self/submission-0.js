class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let product = 1;
        let zeroIndex = [];
        let res= []
        let zeroFound = false;
        nums.forEach((item,index)=>{
            res.push(0);
            if(item!==0)product = product *item;
            else{
                zeroFound = true;
                zeroIndex.push(index)
            }
        })
        if(zeroFound && zeroIndex.length>1){
            return res ;
        }
        else if(zeroFound && zeroIndex.length===1){
            res[zeroIndex[0]] = product;
            return res ;
        }
        res= []
        nums.forEach((item,index)=>{
            let ans = product/item
            res.push(ans);
            
        })
        return res;

    }
}
