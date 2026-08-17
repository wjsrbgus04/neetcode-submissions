class MinStack {
    constructor() {}

    // 스택 배열 선언
    stack = [];

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
      this.stack.unshift(val);
    }

    /**
     * @return {void}
     */
    pop(): void {
      this.stack.splice(0, 1)
    }

    /**
     * @return {number}
     */
    // 맨위 요소 조회
    top(): number {
      return this.stack[0];
    }

    /**
     * @return {number}
     */
    // 가장 작은 값 조회
    getMin(): number {
      let num = this.stack[0];
      for (const e of this.stack) {
        if (e < num) num = e;
      }
      return num;
    }
}
