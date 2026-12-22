const showFormattedDate = (date) => {
  return new Date(date).toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export { showFormattedDate };

// const showFormattedDate = (date) => {
//   const options = {
//     weekday: 'long',
//     year: 'numeric',
//     month: 'long',
//     day: 'numeric',
//   };
//   return new Date(date).toLocaleDateString('id-ID', options);
// };

// export { showFormattedDate };
