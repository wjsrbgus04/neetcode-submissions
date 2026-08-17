class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    // groupAnagrams(strs) {
    //   const hash = {};
    //   const result = [];
      
    //   for (let i = 0; i < strs.length; i++) {
    //     hash[strs[i]] = strs[i];
        
    //     if (result.length > 0) {
    //         const sortedStr = strs[i].split("").sort().join("");
    //         const sortedResult = result.map(x => x.sort())
    //         const targetIndex = sortedResult.findIndex(group => group.some((t) => t.split("").sort().join("") ==sortedStr));
    //         targetIndex !== -1 ?result[targetIndex].push(strs[i]) : result.push([strs[i]])
    //     } else {
    //         result.push([strs[i]])
    //     }
    //   }

    //   return result
    // }
    groupAnagrams(strs) {
        const hash = {};
        
        for (const str of strs) {
            const key = str.split("").sort().join("");
            if (!hash[key]) hash[key] = [];
            hash[key].push(str);
        }
        
        const result = Object.values(hash);
        return result
    }
}
