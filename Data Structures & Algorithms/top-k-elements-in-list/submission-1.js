class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
      const hash = {};
      const bucket =[];

      const getFrequentCount = (n) => {
        const count = nums.filter((num) => num === n).length
        return hash[n] = count;
      };

      for (let num of nums) {
        if (!hash[num]) {
          getFrequentCount(num);
        }
      };

      const result = Object.values(hash).map((n) => parseInt(n)).sort((a, b) => b - a).slice(0, k);

      for (const value of result) {
            const hashValue = Object.keys(hash).find(key => !bucket.find((v) => key == v) && hash[key] == value.toString());
            console.log(hashValue);
            bucket.push(hashValue)
      }

      return bucket    
    }
}
