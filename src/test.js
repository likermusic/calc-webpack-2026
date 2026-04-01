export function sum(a, b) {
  console.log(a + b);
}

// sum(2, 3);
// log;

export function joinArr() {
  import("lodash").then(({ default: _ }) => {
    console.log(_.join([1, 2, 3], [4, 3, 6]));
  });
}
