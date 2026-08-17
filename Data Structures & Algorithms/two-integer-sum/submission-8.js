class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
      const newMap = new Map();
      newMap.set("nums", nums);
      const n = nums.length;

      for (let i = 0; i < n; i++) {
        const comp = target - nums[i];
        const arr = newMap.get("nums");
        const hasComp = arr.includes(comp);
        const compIndex = arr.findIndex(n => n == comp);
        if (hasComp && compIndex != i) {
          const xIndex = arr.findIndex(n => n == comp)
          newMap.set("result", [i, xIndex].sort())
          break;
        }
      }

      return newMap.get("result");
    }
}
