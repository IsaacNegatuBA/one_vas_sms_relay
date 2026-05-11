const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

app.post('/relay-sms', async (req, res) => {
    console.log('Incoming request for:', req.body.phone_number);
    try {
        const response = await axios.post('https://onevas.et/api/partnerSms/send', req.body, {
            timeout: 10000
        });
        res.status(response.status).json(response.data);
    } catch (error) {
        console.error('Relay Error:', error.message);
        res.status(500).json({
            error: 'Relay failed to reach OneVAS',
            details: error.response?.data || error.message
        });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Relay running on port ${PORT}`));