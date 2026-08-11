import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, TextInput } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AppCard from '@/src/core/components/ui/AppCard';
import { VocabularyWord } from '@/src/features/vocabulary/api';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Mock data for search
const mockVocabularyDb: VocabularyWord[] = [
  { id: 1, word: 'abandon', meaning_vi: 'từ bỏ', meaning_en: 'to leave a place, thing, or person', pronunciation: '/əˈbæn.dən/', example_sentence_en: 'We had to abandon the car.', example_sentence_vi: 'Chúng tôi phải bỏ lại chiếc xe.', audio_url: '' },
  { id: 2, word: 'ability', meaning_vi: 'khả năng', meaning_en: 'the physical or mental power or skill needed to do something', pronunciation: '/əˈbɪl.ə.ti/', example_sentence_en: 'She has the ability to learn languages quickly.', example_sentence_vi: 'Cô ấy có khả năng học ngôn ngữ nhanh chóng.', audio_url: '' },
  { id: 3, word: 'abnormal', meaning_vi: 'bất thường', meaning_en: 'different from what is usual or average', pronunciation: '/æbˈnɔː.məl/', example_sentence_en: 'Abnormal weather conditions.', example_sentence_vi: 'Điều kiện thời tiết bất thường.', audio_url: '' },
  { id: 4, word: 'contract', meaning_vi: 'hợp đồng', meaning_en: 'a legal document that states and explains a formal agreement', pronunciation: '/ˈkɒn.trækt/', example_sentence_en: 'They could take legal action against you if you break the contract.', example_sentence_vi: 'Họ có thể kiện bạn nếu bạn vi phạm hợp đồng.', audio_url: '' },
  { id: 5, word: 'agreement', meaning_vi: 'thỏa thuận', meaning_en: 'the situation in which people have the same opinion', pronunciation: '/əˈɡriː.mənt/', example_sentence_en: 'The whole family was in agreement with her about/on what they should do.', example_sentence_vi: 'Cả nhà đều đồng ý với cô ấy về những gì họ nên làm.', audio_url: '' },
  { id: 6, word: 'assurance', meaning_vi: 'sự đảm bảo', meaning_en: 'a promise', pronunciation: '/əˈʃɔː.rəns/', example_sentence_en: 'She gave me her assurance that she would sign the contract.', example_sentence_vi: 'Cô ấy đảm bảo với tôi rằng cô ấy sẽ ký hợp đồng.', audio_url: '' },
  { id: 7, word: 'resolve', meaning_vi: 'giải quyết', meaning_en: 'to solve or end a problem or difficulty', pronunciation: '/rɪˈzɒlv/', example_sentence_en: 'Have you resolved the problem of transport yet?', example_sentence_vi: 'Bạn đã giải quyết vấn đề vận chuyển chưa?', audio_url: '' },
  { id: 8, word: 'specific', meaning_vi: 'cụ thể', meaning_en: 'relating to one thing and not others', pronunciation: '/spəˈsɪf.ɪk/', example_sentence_en: 'The money is intended to be used for specific purposes.', example_sentence_vi: 'Số tiền này dự định được sử dụng cho các mục đích cụ thể.', audio_url: '' },
  { id: 9, word: 'determine', meaning_vi: 'xác định', meaning_en: 'to control or influence something directly', pronunciation: '/dɪˈtɜː.mɪn/', example_sentence_en: 'Your health is determined in part by what you eat.', example_sentence_vi: 'Sức khỏe của bạn một phần được xác định bởi những gì bạn ăn.', audio_url: '' },
  { id: 10, word: 'establish', meaning_vi: 'thành lập', meaning_en: 'to start a company or organization', pronunciation: '/ɪˈstæb.lɪʃ/', example_sentence_en: 'These methods of working were established in the last century.', example_sentence_vi: 'Những phương pháp làm việc này đã được thiết lập từ thế kỷ trước.', audio_url: '' },
];

export default function SearchVocabularyScreen() {
  const { q } = useLocalSearchParams<{ q: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const [searchQuery, setSearchQuery] = useState(q || '');
  const [results, setResults] = useState<VocabularyWord[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const performSearch = (query: string) => {
    setIsSearching(true);
    // Simulate network delay
    setTimeout(() => {
      if (!query.trim()) {
        setResults([]);
      } else {
        const lowerQ = query.toLowerCase();
        const filtered = mockVocabularyDb.filter(
          item => item.word.toLowerCase().includes(lowerQ) || item.meaning_vi.toLowerCase().includes(lowerQ)
        );
        setResults(filtered);
      }
      setIsSearching(false);
    }, 400);
  };

  useEffect(() => {
    if (searchQuery) {
      performSearch(searchQuery);
    }
  }, []);

  const handleSearchSubmit = () => {
    performSearch(searchQuery);
  };

  const renderItem = ({ item }: { item: VocabularyWord }) => (
    <TouchableOpacity 
      activeOpacity={0.7} 
      onPress={() => router.push(`/vocabulary/word/${item.id}`)}
    >
      <AppCard style={styles.wordCard}>
        <View style={styles.wordHeader}>
          <Text style={styles.wordTitle}>{item.word}</Text>
          <Text style={styles.wordPronunciation}>{item.pronunciation}</Text>
        </View>
        <Text style={styles.wordMeaning}>{item.meaning_vi}</Text>
        <Ionicons name="chevron-forward" size={20} color="#CBD5E1" style={styles.arrowIcon} />
      </AppCard>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { paddingTop: Math.max(0, 24) }]}>
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* Yellow Custom Header */}
      <View style={styles.customHeader}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
          <TextInput 
            style={styles.searchInput}
            placeholder="Tìm kiếm từ vựng..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearchSubmit}
            returnKeyType="search"
            autoFocus={!q}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearBtn}>
              <Ionicons name="close-circle" size={18} color="#94A3B8" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {isSearching ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#60a5fa" />
          </View>
        ) : results.length > 0 ? (
          <FlatList
            data={results}
            keyExtractor={item => item.id.toString()}
            renderItem={renderItem}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        ) : searchQuery.trim() ? (
          <View style={styles.center}>
            <Ionicons name="search-outline" size={64} color="#CBD5E1" />
            <Text style={styles.emptyText}>Không tìm thấy từ vựng nào</Text>
            <Text style={styles.emptySubText}>Vui lòng thử lại với từ khóa khác</Text>
          </View>
        ) : (
          <View style={styles.center}>
            <Ionicons name="book-outline" size={64} color="#CBD5E1" />
            <Text style={styles.emptyText}>Nhập từ vựng cần tìm kiếm</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  customHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#60a5fa',
  },
  backBtn: {
    padding: 8,
    marginRight: 8,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    height: 44,
    borderRadius: 22,
    paddingHorizontal: 16,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#0F172A',
  },
  clearBtn: {
    padding: 4,
  },
  content: {
    flex: 1,
  },
  listContent: {
    padding: 16,
  },
  wordCard: {
    padding: 16,
    marginBottom: 12,
    position: 'relative',
  },
  wordHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 4,
  },
  wordTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
    marginRight: 8,
  },
  wordPronunciation: {
    fontSize: 14,
    color: '#64748B',
  },
  wordMeaning: {
    fontSize: 15,
    color: '#10B981',
    fontWeight: '600',
    marginRight: 24, // space for arrow
  },
  arrowIcon: {
    position: 'absolute',
    right: 16,
    top: '50%',
    marginTop: -10,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#475569',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubText: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
  }
});
