const axios = require('axios');
const fs = require('fs');
const path = require('path');

const SKINS_API = 'https://valorant-api.com/v1/weapons/skins';
const DIR = path.join(__dirname, 'public', 'assets', 'skins');

async function downloadSkins() {
    try {
        console.log('Fetching skins list...');
        const res = await axios.get(SKINS_API);
        let skins = res.data.data.filter(s => s.displayIcon !== null);

        // Shuffle and pick 60 skins for the roulette
        skins = skins.sort(() => 0.5 - Math.random()).slice(0, 60);

        for (const skin of skins) {
            const fileName = skin.displayName.replace(/[^a-zA-Z0-9]/g, '_') + '.png';
            const filePath = path.join(DIR, fileName);
            console.log(`Downloading ${skin.displayName}...`);

            const imgRes = await axios.get(skin.displayIcon, { responseType: 'stream' });
            const writer = fs.createWriteStream(filePath);

            imgRes.data.pipe(writer);

            await new Promise((resolve, reject) => {
                writer.on('finish', resolve);
                writer.on('error', reject);
            });
        }
        console.log('Done downloading 15 skins.');
    } catch (err) {
        console.error('Error:', err.message);
    }
}

downloadSkins();
