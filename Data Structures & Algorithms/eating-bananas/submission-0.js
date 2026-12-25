class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
      let isValid = (rate)=>{
        let totalHour = 0;
        piles.forEach((item)=>{
         totalHour+=Math.ceil(item/rate)
        })
       return h>= totalHour
      }
      let ans=-1;
      piles=piles.sort((a,b)=>{return a-b})
      let low= 1;
      let high=piles[piles.length-1]
      while(high>=low){
        let sum = high+low
        let mid = Math.ceil(sum/2)
        if(isValid(mid)){
          ans=mid;
          high=mid-1
        }
        else low=mid+1
      }
      return ans;
    }
}
