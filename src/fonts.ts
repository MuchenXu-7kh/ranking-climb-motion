import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

loadFont({family: 'Inter', url: staticFile('fonts/Inter-400.woff2'), weight: '400'});
loadFont({family: 'Inter', url: staticFile('fonts/Inter-700.woff2'), weight: '700'});
loadFont({family: 'Noto Sans', url: staticFile('fonts/NotoSans-Regular.ttf'), weight: '400'});
loadFont({family: 'Noto Sans', url: staticFile('fonts/NotoSans-Bold.ttf'), weight: '700'});
loadFont({family: 'Noto Serif', url: staticFile('fonts/NotoSerif-Regular.ttf'), weight: '400'});
loadFont({family: 'Noto Serif', url: staticFile('fonts/NotoSerif-Bold.ttf'), weight: '700'});
