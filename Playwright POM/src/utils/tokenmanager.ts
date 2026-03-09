import fs from 'fs';
import path from 'path';

export function getToken() {
    const tokenFile = JSON.parse(
        fs.readFileSync(
            path.resolve(__dirname, '../../token.json'),
            'utf-8'
        )
    );

    return tokenFile.token;
}