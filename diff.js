class TextDiff {
  compare(text1, text2) {
    const lines1 = text1.split("
");
    const lines2 = text2.split("
");
    const result = [];
    const lcs = this.lcs(lines1, lines2);
    let i = 0, j = 0, k = 0;
    while (k < lcs.length) {
      while (i < lines1.length && lines1[i] !== lcs[k]) {
        result.push({ type: "removed", line: lines1[i], num: i + 1 }); i++;
      }
      while (j < lines2.length && lines2[j] !== lcs[k]) {
        result.push({ type: "added", line: lines2[j], num: j + 1 }); j++;
      }
      result.push({ type: "same", line: lcs[k], num: i + 1 }); i++; j++; k++;
    }
    while (i < lines1.length) { result.push({ type: "removed", line: lines1[i], num: i + 1 }); i++; }
    while (j < lines2.length) { result.push({ type: "added", line: lines2[j], num: j + 1 }); j++; }
    return result;
  }

  lcs(a, b) {
    const dp = Array(a.length + 1).fill(null).map(() => Array(b.length + 1).fill(0));
    for (let i = 1; i <= a.length; i++)
      for (let j = 1; j <= b.length; j++)
        dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1] + 1 : Math.max(dp[i-1][j], dp[i][j-1]);
    const result = [];
    let i = a.length, j = b.length;
    while (i > 0 && j > 0) {
      if (a[i-1] === b[j-1]) { result.unshift(a[i-1]); i--; j--; }
      else if (dp[i-1][j] > dp[i][j-1]) i--;
      else j--;
    }
    return result;
  }

  stats(diff) {
    return { added: diff.filter(d => d.type === "added").length, removed: diff.filter(d => d.type === "removed").length, unchanged: diff.filter(d => d.type === "same").length };
  }
}
module.exports = { TextDiff };
