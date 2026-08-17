class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) {
            return false;
        }

        // let sSort = s.split('').sort().join();
        // let tSort = t.split('').sort().join();
        // return sSort == tSort;

      const hash = {};
      hash[s] = s.split('').sort().join();
      hash[t] = t.split('').sort().join();
      return hash[s] == hash[t];
    }
}
