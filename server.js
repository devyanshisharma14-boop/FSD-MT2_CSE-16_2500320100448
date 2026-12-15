const express = require('express');

const app = express();

app.use(express.json());

// Server Port
const PORT = process.env.PORT || 3005;

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
