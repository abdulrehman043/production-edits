import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CATEGORIES, type Tool } from '../lib/tools';
import { colors } from '../lib/theme';

function ToolCard({ tool, accent }: { tool: Tool; accent: string }) {
  const live = tool.status === 'live';
  const body = (
    <View style={[styles.card, live && { borderColor: accent }]}>
      <View style={styles.cardTop}>
        <Text style={styles.cardTitle}>{tool.title}</Text>
        <Text style={[styles.badge, live ? { backgroundColor: accent, color: '#052e16' } : styles.badgeSoon]}>
          {live ? 'Open' : 'Soon'}
        </Text>
      </View>
      <Text style={styles.cardDesc}>{tool.description}</Text>
    </View>
  );

  if (!live || !tool.href) return <View style={[styles.cardWrap, styles.dim]}>{body}</View>;
  return (
    <Link href={tool.href as never} asChild>
      <Pressable style={styles.cardWrap}>{body}</Pressable>
    </Link>
  );
}

export default function Home() {
  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Text style={styles.h1}>Fix media problems fast.</Text>
      <Text style={styles.lead}>
        Video, voice and image tools that run on your device. Your files never leave it.
      </Text>

      {CATEGORIES.map((cat) => (
        <View key={cat.id} style={styles.section}>
          <View style={styles.sectionHead}>
            <View style={[styles.dot, { backgroundColor: cat.accent }]} />
            <Text style={styles.h2}>{cat.title}</Text>
          </View>
          <Text style={styles.blurb}>{cat.blurb}</Text>
          <View style={styles.grid}>
            {cat.tools.map((t) => (
              <ToolCard key={t.id} tool={t} accent={cat.accent} />
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, paddingBottom: 48, maxWidth: 1040, width: '100%', alignSelf: 'center' },
  h1: { color: colors.text, fontSize: 28, fontWeight: '700', marginTop: 8 },
  lead: { color: colors.muted, fontSize: 15, marginTop: 6, marginBottom: 8 },
  section: { marginTop: 24 },
  sectionHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  h2: { color: colors.text, fontSize: 18, fontWeight: '600' },
  blurb: { color: colors.muted, fontSize: 13, marginTop: 2, marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  cardWrap: { flexGrow: 1, flexBasis: 240, maxWidth: '100%' },
  dim: { opacity: 0.55 },
  card: {
    backgroundColor: colors.panel,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    height: '100%',
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  cardTitle: { color: colors.text, fontSize: 16, fontWeight: '600', flexShrink: 1 },
  badge: { fontSize: 11, fontWeight: '700', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999, overflow: 'hidden' },
  badgeSoon: { backgroundColor: colors.line, color: colors.muted },
  cardDesc: { color: colors.muted, fontSize: 13, marginTop: 6 },
});
