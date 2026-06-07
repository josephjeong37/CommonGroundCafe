import express from 'express';

const app = express();
const PORT = 3000;

// Serve the workspace root where our standard index.html sits
app.use(express.static('.'));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Development Server running on port ${PORT}`);
});
