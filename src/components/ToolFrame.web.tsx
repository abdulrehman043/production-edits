import { createElement } from 'react';
import { View } from 'react-native';

type Props = { path: string; title: string };

// On web, tools are self-contained HTML pages in /public/tools, embedded same-origin.
export function ToolFrame({ path, title }: Props) {
  const base = (process.env.EXPO_BASE_URL ?? '').replace(/\/$/, '');
  return (
    <View style={{ flex: 1 }}>
      {createElement('iframe', {
        src: `${base}/${path}`,
        title,
        allow: 'camera; microphone; autoplay; clipboard-write',
        style: { border: 0, width: '100%', height: '100%', flex: 1 },
      })}
    </View>
  );
}
