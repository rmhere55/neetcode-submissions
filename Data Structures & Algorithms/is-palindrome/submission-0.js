class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        s= s.toLowerCase()
        let clear = ""
    for (let i = 0; i < s.length; i++) {
        let ch = s[i]
        if(ch >= 'a'&& ch<='z' || ch >= '0' && ch <= '9'){
            clear +=ch
        }
    }

        let start = 0 ;
        let last = clear.length -1;
        
        
        while(start < last ){
            if (clear[start] !== clear[last]){
                return false 
            }
            start++
            last--
        }
        return true
    }
}
