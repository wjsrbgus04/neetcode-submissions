class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    
    // 스택 배열 선언
    stack = [];

    isValid(s: string) { 
      for (const b of s) {
        if (
          this.top() == "[" && b == "]" || 
          this.top() == "{" && b == "}" || 
          this.top() == "(" && b == ")") {
            this.stack.pop();
        } 
        else {
            this.stack.push(b);
        }
      }
      return !this.stack.length ? true : false
    }

    top() {
      return this.stack[this.stack.length - 1];
    }
}