export const photoData = file => new Promise((resolve, reject) => {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) return reject(new Error('Pilih foto PNG, JPG, atau WEBP.'));
  const reader = new FileReader(), img = new Image();
  reader.onload = () => {
    img.onload = () => {
      const s = Math.min(1, 256 / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.width * s)); c.height = Math.max(1, Math.round(img.height * s));
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
      resolve(c.toDataURL('image/jpeg', .82));
    };
    img.onerror = () => reject(new Error('Foto tidak bisa dibaca.')); img.src = reader.result;
  };
  reader.onerror = () => reject(new Error('Foto tidak bisa dibaca.')); reader.readAsDataURL(file);
});
