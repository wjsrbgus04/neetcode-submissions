class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let found = false;
        let freshArr = [];

        for (let i = 0; i < nums.length; i++) {
          if (freshArr.includes(nums[i])) {
            found = true;
            break;
          }
          freshArr.push(nums[i]);
        }

        return found;
    }
}