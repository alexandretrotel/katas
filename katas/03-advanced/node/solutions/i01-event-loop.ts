// Article: The event loop
// No code to write: guess the order of the logs for each snippet.
// The test really runs the snippet and compares.

export const snippets = {
  // CommonJS file.
  basics: `
    setImmediate(() => console.log("immediate"));
    Promise.resolve().then(() => console.log("promise"));
    process.nextTick(() => console.log("nextTick"));
    console.log("sync");
  `,
  // CommonJS file. We are inside an I/O callback.
  insideIo: `
    require("node:fs").stat(".", () => {
      setTimeout(() => console.log("timeout"), 0);
      setImmediate(() => console.log("immediate"));
      process.nextTick(() => console.log("nextTick"));
    });
  `,
  // CommonJS file. await cuts the function in two.
  asyncFunction: `
    async function main() {
      console.log("A");
      await null;
      console.log("B");
    }
    main();
    console.log("C");
  `,
  // ES module: the code already runs inside a microtask.
  esModule: `
    process.nextTick(() => console.log("nextTick"));
    Promise.resolve().then(() => console.log("promise"));
    console.log("sync");
  `,
};

export const predictions: Record<keyof typeof snippets, string[]> = {
  basics: ["sync", "nextTick", "promise", "immediate"],
  insideIo: ["nextTick", "immediate", "timeout"],
  asyncFunction: ["A", "C", "B"],
  esModule: ["sync", "promise", "nextTick"],
};
