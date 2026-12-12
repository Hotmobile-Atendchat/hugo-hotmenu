import { open } from 'node:fs/promises';

const [path, widthArg, heightArg] = process.argv.slice(2);
if (!path || !/^[1-9]\d*$/.test(widthArg ?? '') || !/^[1-9]\d*$/.test(heightArg ?? '')) {
  console.error('Uso: node verificar-png.mjs ARQUIVO LARGURA ALTURA');
  process.exit(2);
}
let handle;
try {
  handle = await open(path, 'r');
  const header = Buffer.alloc(24);
  const { bytesRead } = await handle.read(header, 0, 24, 0);
  if (bytesRead !== 24 || !header.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10])) || header.toString('ascii',12,16) !== 'IHDR') {
    throw new Error('Arquivo não possui cabeçalho PNG/IHDR válido.');
  }
  const width = header.readUInt32BE(16);
  const height = header.readUInt32BE(20);
  const expected = { width: Number(widthArg), height: Number(heightArg) };
  const pass = width === expected.width && height === expected.height;
  console.log(JSON.stringify({ path, width, height, expected, pass, scope: 'dimensoes; nao valida layout ou integridade completa' }));
  if (!pass) process.exitCode = 1;
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
} finally {
  await handle?.close();
}
