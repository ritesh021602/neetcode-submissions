class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const sortString = (str)=>{
            return str.split('').sort().join()
        }
        let obj = {}
        strs.forEach((item)=>{
            if(obj[`${sortString(item)}`]){
                obj[`${sortString(item)}`].push(item)
            }
            else{
                 obj[`${sortString(item)}`]=[item]
            }
        })
        let res = [];
        for(const key in obj){
            res.push(obj[key])
        }
        return res;
    }
}
