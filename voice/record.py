"""Rebuild the bundled Swedish narration with Piper, Praat and ffmpeg."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import wave
import parselmouth as pm
import onnx
from piper_tts import PiperVoice, SynthesisConfig

root = Path(__file__).resolve().parents[1]
# The Swedish NST model already computes the duration of each phoneme.
# Expose those values alongside the matching waveform, in a temporary copy.
model = onnx.load(sys.argv[1])
duration = next(n.output[0] for n in model.graph.node if n.name == '/Ceil')
model.graph.output.append(onnx.helper.make_tensor_value_info(
    duration, onnx.TensorProto.FLOAT, ['batch_size', 1, 'num_phonemes']))
with tempfile.TemporaryDirectory() as temp:
    path = Path(temp)/'timed.onnx'
    onnx.save(model, path)
    voice = PiperVoice.load(path, config_path=sys.argv[1]+'.json')
del model

def mouth(phoneme, previous):
    if phoneme in ('ː', 'ˑ'):
        return previous
    for shape, sounds in {
        'M':'bmp', 'A':'aɑæɐ', 'I':'jɛeɪi', 'O':'ɔoɒ', 'U':'ʉɯyʏuʊøœɵʌw',
        'F':'fv', 'S':'ʃszɕçʂʒ', 'L':'lnrɭɳɖɹdʈtŋ', '.':'^$.,!?:_ '
    }.items():
        if phoneme in sounds:
            return shape
    return 'E'

def timeline(alignments, rate):
    # One viseme per 25 ms. Always round absolute times to prevent gradual drift.
    track, end, last = '', 0, '.'
    for a in alignments:
        end += int(a.num_samples)
        last = mouth(a.phoneme,last)
        track += last * (round(end*40/rate)-len(track))
    return track, end

cues = {}
target = Path(sys.argv[2])
target.mkdir(exist_ok=True, parents=True)
lines = json.loads(subprocess.check_output([
    "node", "--input-type=module", "-e",
    "import {lines} from './src/narration.js';console.log(JSON.stringify(lines))"
], cwd=root))
unchanged = {}
if '--missing' in sys.argv and (target/'lines.json').exists() and (target/'mouth.json').exists():
    unchanged = json.loads((target/'lines.json').read_text())
    cues = {k:v for k,v in json.loads((target/'mouth.json').read_text()).items() if k in lines}
for name, text in lines.items():
    if unchanged.get(name) == text and name in cues and (target/(name+'.mp3')).exists():
        continue
    soft = name in ('rest', 'resting', 'together', 'rainy', 'thanks', 'mood0', 'mood1','company','cuddle','peekHide')
    bright = name in ('home', 'welcome', 'prize', 'mood4', 'play','peekShow') or name.startswith(('hello','again'))
    card = name.startswith("request") or name == "pick"
    config = SynthesisConfig(length_scale=1.10 if soft else 1.04, noise_scale=.56,
                             noise_w_scale=.52 if card else .56, sentence_silence=.21 if card else .15 if soft else .11)
    text = text.replace('Posty','Posti').replace('covid','kåvid')
    with tempfile.TemporaryDirectory() as folder:
        tmp = str(Path(folder)/'clip.wav')
        with wave.open(tmp, 'wb') as f:
            aligned = voice.synthesize_wav(text, f, syn_config=config, include_alignments=True)
            track, samples = timeline(aligned, f.getframerate())
            assert samples == f.getnframes(), (name, samples, f.getnframes())
            cues[name] = track
        sound = pm.Sound(tmp)
        # Keep the contour and natural pauses, with a warmer, lighter timbre for Posty.
        adjusted = pm.praat.call(sound, 'Change gender', 60., 290., 1.15 if card else 1.18,
                                 (156. if name == 'pick' else 144.) if card else (151. if soft else 170. if bright else 161.),
                                 1.10 if card else 1.06, 1.)
        adjusted.scale_peak(.9)
        adjusted.save(tmp, 'WAV')
        level = -22 if name=='peekHide' else -18
        subprocess.run(['ffmpeg','-loglevel','error','-y','-i',tmp,'-af',
                        f'highpass=f=78,loudnorm=I={level}:LRA=8:TP=-2','-ar','24000','-ac','1',
                        '-c:a','libmp3lame','-b:a','48k',str(target/(name+'.mp3'))], check=True)
        print(name, round(adjusted.duration,2), round(len(text)/adjusted.duration,2), flush=True)
(target/'lines.json').write_text(json.dumps(lines,ensure_ascii=False,indent=2)+'\n')
(target/'mouth.json').write_text(json.dumps(cues,indent=2)+'\n')
