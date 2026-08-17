class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
      const hash = {};
      let isDuplicated = false;

      for (let i = 0; i < nums.length; i++) {
        if (hash.hasOwnProperty(nums[i].toString())) {
          isDuplicated = true;
          break;
        }

        hash[nums[i]] = nums[i];
      }

      return isDuplicated;
    }
}
