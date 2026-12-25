class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let anagramMap = {}
        let returnSorted = (str)=>{
            return str.split("").sort().join("")
        }
        strs.forEach((item)=>{
            let key = returnSorted(item)
            if(!anagramMap[key]){
               anagramMap[key]=[item]
            }
            else anagramMap[key].push(item)
        })
        let ans=[]
        for(const key in anagramMap){
            ans.push(anagramMap[key])
        }
        return ans
    }
}
