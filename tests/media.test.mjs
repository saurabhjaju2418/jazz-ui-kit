import test from 'node:test'; import assert from 'node:assert'; import fs from 'node:fs';
const demo=fs.readFileSync(new URL('../demo/index.html',import.meta.url),'utf8');
test('sample media wired',()=>{
  for(const x of ['media/sample-video.mp4','media/sample-audio.mp3','media/sample-poster.jpg','media/sample-captions.vtt','id="video-seek"','id="video-volume"','id="audio-seek"','id="audio-volume"','id="video-captions"']) assert.ok(demo.includes(x),x);
  assert.ok(!demo.includes('demo shell, no audio file'));
  assert.ok(fs.existsSync(new URL('../demo/media/sample-captions.vtt',import.meta.url)));
});
