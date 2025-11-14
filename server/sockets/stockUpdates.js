const Book = require('../models/Book');

module.exports = (io) => {
  const changeStream = Book.watch();

  changeStream.on('change', (change) => {
    if (change.operationType === 'update') {
      const { documentKey, updateDescription } = change;
      const { updatedFields } = updateDescription;

      if (updatedFields && updatedFields.stock !== undefined) {
        io.emit('stock:update', {
          bookId: documentKey._id,
          newStock: updatedFields.stock,
        });
      }
    }
  });
};
