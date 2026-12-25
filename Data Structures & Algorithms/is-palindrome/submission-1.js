class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let toCheckString = ""; 
        function isAlphanumeric(ch) {
             if (
                    !(
                        (ch >= 'a' && ch <= 'z') ||
                        (ch >= 'A' && ch <= 'Z') ||
                        (ch >= '0' && ch <= '9')
                    )
                ) {
                    return false;
                }
            return true;
        }


        Array.from(s).forEach((item) => {
            if (isAlphanumeric(item)) toCheckString=  toCheckString+item.toLowerCase()
        })
        let low = 0;
        let high =  toCheckString.length-1;
        while(high>low){
            if( toCheckString[low]!== toCheckString[high])return false;
            low++;
            high--;
        }
        return true;
    }
}
