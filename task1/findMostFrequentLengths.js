function findMostFrequentLengths(arrString) {
    if(Array.isArray(arrString)) {
        let freq = {}
        let maxFreq = 0
        for (const str of arrString) {
          let len = str.length
          if (freq[len]){
              freq[len] +=1
          } else (
            freq[len] = 1
          )
          if (freq[len] > maxFreq)
            maxFreq = freq[len]
        }
    
        return arrString.filter(str => freq[str.length] === maxFreq)
    }
    return []
    
}
console.log(findMostFrequentLengths(['a', 'ab', 'abc', 'cd', 'def', 'gh'])); 
console.log(findMostFrequentLengths(['abcd', 'ab', 'abc', 'cd', 'def', 'ghi'])); 
console.log(findMostFrequentLengths(null))
console.log(findMostFrequentLengths([]))