class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let stack = []
        for(let i=0;i<s.length;i++){
            if(stack.length>0){
                let last = stack.length-1;
                if(s[i]==="("|| s[i]==="[" || s[i]==="{"){
                    stack.push(s[i])
                }
                else{
                    if(s[i]==="]" && stack[last]!=="[")return false;
                    else if(s[i]==="}" && stack[last]!=="{")return false;
                    else if(s[i]===")" && stack[last]!=="(")return false;
                    stack.pop()
                }
            }
            else {
                stack.push(s[i])
            }
        }
        if(stack.length===0)return true
        return false;
    }
}
