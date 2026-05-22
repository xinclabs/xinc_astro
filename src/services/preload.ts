import { Asset } from 'expo-asset';
import { Image } from 'expo-image';
import { PLANETS } from '@/src/data/planets';

export async function preloadImages() {
  const sources = Object.values(PLANETS).map((p) => p.img);
  const tasks = sources.map((src) => {
    if (typeof src === 'number') {
      return Asset.fromModule(src).downloadAsync();
    }
    if (typeof src === 'string') {
      return Image.prefetch(src);
    }
    return Promise.resolve();
  });

  await Promise.all(tasks);
}
