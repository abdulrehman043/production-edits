import { WebView } from 'react-native-webview';
import { SITE_URL } from '../lib/tools';
import { colors } from '../lib/theme';

type Props = { path: string; title: string };

// On iOS/Android, load the same hosted tool page in a WebView so web and native share one engine.
export function ToolFrame({ path }: Props) {
  return (
    <WebView
      source={{ uri: `${SITE_URL}/${path}` }}
      style={{ flex: 1, backgroundColor: colors.bg }}
      allowsInlineMediaPlayback
      mediaPlaybackRequiresUserAction={false}
      mediaCapturePermissionGrantType="grant"
      allowFileAccess
    />
  );
}
