const express = require('express');
const router = express.Router();
const multer = require('multer');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const upload = multer({ dest: path.join(__dirname, '..', 'uploads') });

function deriveKey(password, salt) {
  return crypto.scryptSync(password, salt, 32);
}

// ===== ENCRYPT =====
router.post('/encrypt', upload.single('image'), (req, res) => {
  try {
    const { password } = req.body;
    if (!password) return res.status(400).json({ error: 'Password is required' });
    if (!req.file) return res.status(400).json({ error: 'Image file is required' });

    const imageBuffer = fs.readFileSync(req.file.path);

    const originalHash = crypto.createHash('sha256').update(imageBuffer).digest('hex');

    const salt = crypto.randomBytes(16);
    const iv = crypto.randomBytes(16);
    const key = deriveKey(password, salt);

    const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
    const encrypted = Buffer.concat([cipher.update(imageBuffer), cipher.final()]);

    const hashBuffer = Buffer.from(originalHash, 'hex');
    const finalBuffer = Buffer.concat([salt, iv, hashBuffer, encrypted]);

    const outputFilename = `${Date.now()}-${req.file.originalname}.enc`;
    const outputPath = path.join(__dirname, '..', 'uploads', 'encrypted', outputFilename);
    fs.writeFileSync(outputPath, finalBuffer);

    fs.unlinkSync(req.file.path);

    res.download(outputPath, outputFilename);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Encryption failed' });
  }
});

// ===== DECRYPT =====
router.post('/decrypt', upload.single('image'), (req, res) => {
  try {
    const { password } = req.body;
    if (!password) return res.status(400).json({ error: 'Password is required' });
    if (!req.file) return res.status(400).json({ error: 'Encrypted file is required' });

    const fileBuffer = fs.readFileSync(req.file.path);

    const salt = fileBuffer.subarray(0, 16);
    const iv = fileBuffer.subarray(16, 32);
    const storedHash = fileBuffer.subarray(32, 64);
    const encryptedData = fileBuffer.subarray(64);

    const key = deriveKey(password, salt);

    const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
    const decrypted = Buffer.concat([decipher.update(encryptedData), decipher.final()]);

    const recomputedHash = crypto.createHash('sha256').update(decrypted).digest('hex');
    const tampered = recomputedHash !== storedHash.toString('hex');

    const outputFilename = `${Date.now()}-decrypted.png`;
    const outputPath = path.join(__dirname, '..', 'uploads', 'decrypted', outputFilename);
    fs.writeFileSync(outputPath, decrypted);

    fs.unlinkSync(req.file.path);

    res.setHeader('X-Integrity-Status', tampered ? 'TAMPERED' : 'OK');
    res.download(outputPath, outputFilename);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: 'Decryption failed. Wrong password or corrupted file.' });
  }
});

module.exports = router;