// const asyncHandler = (fn) => {
//   return () => {
//     Promise.resolve(fn()).catch((err) => {
//       throw new Error(err)
//     });
//   };
// };

// export default asyncHandler;

const asyncHandler = (fn) => {
  return (...args) => {
    return Promise.resolve(fn(...args)).catch((err) => {
      throw err; 
    });
  };
};

export default asyncHandler;