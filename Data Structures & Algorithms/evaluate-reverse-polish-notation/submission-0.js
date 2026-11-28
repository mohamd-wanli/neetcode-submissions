class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        const operators = new Set(["+", "-", "*", "/"]);
  const stack = [];

  for (const char of tokens) {
    if (!operators.has(char)) {
      stack.push(Number(char));
    } else {
      const b = stack.pop();
      const a = stack.pop();

      if (char === "+") stack.push(a + b);
      else if (char === "-") stack.push(a - b);
      else if (char === "*") stack.push(a * b);
      else stack.push(Math.trunc(a / b));
    }
  }

  return stack[0];
    }
}
