import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Get the installer path from arguments
const installerPath = process.argv[2];

if (!installerPath) {
  console.error('Usage: tsx update-release.ts <path-to-installer>');
  process.exit(1);
}

const resolvedPath = path.resolve(installerPath);

if (!fs.existsSync(resolvedPath)) {
  console.error(`File not found: ${resolvedPath}`);
  process.exit(1);
}

try {
  // 1. Compute SHA-256
  const fileBuffer = fs.readFileSync(resolvedPath);
  const hashSum = crypto.createHash('sha256');
  hashSum.update(fileBuffer);
  const sha256 = hashSum.digest('hex');

  // 2. Compute file size in MB
  const stats = fs.statSync(resolvedPath);
  const fileSizeMB = (stats.size / (1024 * 1024)).toFixed(1);

  // 3. Get modification date
  const dateObj = new Date(stats.mtime);
  const releaseDate = dateObj.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

  // Update site.config.ts
  const siteConfigPath = path.resolve(__dirname, '../site.config.ts');
  if (fs.existsSync(siteConfigPath)) {
    let siteConfigContent = fs.readFileSync(siteConfigPath, 'utf8');
    
    siteConfigContent = siteConfigContent.replace(
      /fileSizeMB:\s*".*?"/,
      `fileSizeMB: "${fileSizeMB}"`
    );
    siteConfigContent = siteConfigContent.replace(
      /sha256:\s*".*?"/,
      `sha256: "${sha256}"`
    );
    siteConfigContent = siteConfigContent.replace(
      /releaseDate:\s*".*?"/,
      `releaseDate: "${releaseDate}"`
    );

    fs.writeFileSync(siteConfigPath, siteConfigContent);
    console.log(`Updated site.config.ts with: size=${fileSizeMB} MB, date=${releaseDate}, hash=${sha256}`);
  } else {
    console.error('site.config.ts not found');
  }

  // Update releases.json
  const releasesPath = path.resolve(__dirname, '../releases.json');
  if (fs.existsSync(releasesPath)) {
    let releasesData = JSON.parse(fs.readFileSync(releasesPath, 'utf8'));
    if (releasesData && releasesData.length > 0) {
      releasesData[0].date = releaseDate;
      fs.writeFileSync(releasesPath, JSON.stringify(releasesData, null, 2));
      console.log(`Updated releases.json with date=${releaseDate}`);
    }
  } else {
    console.error('releases.json not found');
  }

} catch (err) {
  console.error('Error updating release data:', err);
}
