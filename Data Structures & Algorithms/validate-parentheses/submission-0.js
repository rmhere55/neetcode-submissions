class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let stack = []
        let pair = {
            ')': '(',
            '}': '{',
            ']': '['
        }

        for(let ch of s){
            if(ch === '(' || ch=== '{' || ch === "["){
                stack.push(ch)
            }
            else {
                if (stack.length === 0 ||
                 stack.pop() !== pair[ch] ){
                    return false 
            }}
        }


        return stack.length === 0 
    }
}
