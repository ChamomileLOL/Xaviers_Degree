//1. Summon the tools we need
const express = require('express');
const cors = require('cors');

//2. Create the application (The Mind)
const app = express();

//3. Allow the mind to accept connections (The Visa)
app.use(cors());
app.use(express.json());

//4. Define a clear and distinct thought (The Route)
//When the world asks for the root "/", we respond with truth.
app.get('/', (req,res) => {
    res.send('I think, therefore I am deployed.');
});

//5. Open the ears (Listen on a Port)
// We use a specific channel (Port 5000) or whatever the environment gives us.
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port${PORT}`);
});