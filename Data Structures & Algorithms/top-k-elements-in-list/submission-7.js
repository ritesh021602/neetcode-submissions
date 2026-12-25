class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
       let freqMap = {}
        let res=[]
       nums.forEach((item)=>{
        if(!freqMap[item]){
            freqMap[item]=1;
        }
        else{
           freqMap[item]++;
        }
        res.push([])
       })
       res.push([])
       for(const key in freqMap){
        let ind = freqMap[key]
        res[ind].push(parseInt(key))
       }
       let ans=[]
       for(let i=res.length-1;i>=0;i--){
        let arr= res[i]
        if(arr.length){ans=[...ans,...arr]}
        if(ans.length>=k)return ans
       }
       return ans;
    }
}
