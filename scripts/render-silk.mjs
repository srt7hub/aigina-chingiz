// Четырёхсекундная петля: локальная деформация складок и скользящий свет.
import { spawnSync } from 'node:child_process';
const phase = '2*PI*T/4';
const waveX = `X+(42*sin(${phase}+Y/160+X/410)+18*sin(2*${phase}-Y/290+X/190))*sin(PI*X/W)`;
const waveY = `Y+(24*sin(${phase}+X/180-Y/550)+10*sin(2*${phase}+Y/210))*sin(PI*Y/H)`;
const light = `(1+0.085*sin(${phase}+Y/160+X/410)-0.04*sin(${phase}+X/180-Y/550))`;
const filter = `scale=720:1080,format=gbrp,geq=r='r(${waveX},${waveY})*${light}':g='g(${waveX},${waveY})*${light}':b='b(${waveX},${waveY})*${light}',format=yuv420p`;
const result = spawnSync('ffmpeg', [
  '-hide_banner', '-loglevel', 'warning', '-y', '-loop', '1', '-framerate', '24',
  '-i', 'assets/wine-silk.png', '-vf', filter, '-t', '4', '-an',
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '25', '-pix_fmt', 'yuv420p',
  '-movflags', '+faststart', 'assets/wine-silk-motion.mp4',
], { stdio: 'inherit' });
if (result.status !== 0) process.exit(result.status ?? 1);
