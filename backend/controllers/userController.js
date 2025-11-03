export const renderForm = (req, res) => {
  res.render("upload"); // render form
};

export const uploadPhoto = (req, res) => {
  if (!req.file) {
    return res.send("Please upload a file!");
  }

  res.send(`
    <h2>File uploaded successfully!</h2>
    <p>File name: ${req.file.filename}</p>
    <img src="/uploads/${req.file.filename}" width="200"/>
  `);
};
