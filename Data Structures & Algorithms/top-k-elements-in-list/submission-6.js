class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let obj ={}
        let res = []
        let buckets =nums.map((item)=>{return []})
        buckets.push([])
       nums.forEach((item)=>{
        if(obj[item])obj[item]++;
        else obj[item] = 1;
       })
       for (const key in obj){
        buckets[obj[key]].push(Number(key))
       }
       for(let i = buckets.length;i!==0&& res.length<k;i--){
       buckets[i] && buckets[i].length && buckets[i].forEach(
            (item)=>{
                res.push(item)
                if(res.length===k)return res;
            }
        )
       }
       return res;
       

    }
}
