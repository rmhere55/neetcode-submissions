class MinStack {
    constructor() {

    this.items = []
    this.minStack = []
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        this.items.push(val)
        
        if(this.minStack.length === 0 ){
            this.minStack.push(val)
        }
        else{
        let lastMin = this.minStack[this.minStack.length -1]
        if(val < lastMin){
            this.minStack.push(val)
        }else{
            this.minStack.push(lastMin)
        }
        }
    }

    /**
     * @return {void}
     */
    pop() {
        this.items.pop();
        this.minStack.pop();
    }

    /**
     * @return {number}
     */
    top() {
       return this.items[this.items.length -1]
        
    }

    /**
     * @return {number}
     */
    getMin() {
      return this.minStack[this.minStack.length - 1];
    }
}
