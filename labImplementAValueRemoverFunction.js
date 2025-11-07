function destroyer(arr, ...removes) {
    let remains = arr.filter(element => !removes.includes(element));
    return remains;
  }