import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  ScrollView,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useQuery } from '@tanstack/react-query'; 

import { Article, ArticleService } from "../../apis/post.api";
import { Category, CategoryService } from "../../apis/category.api";

const CategoryChip: React.FC<{ item: Category }> = ({ item }) => (
  <TouchableOpacity style={homeStyles.categoryChip}>
    <Text style={homeStyles.categoryText}>{item.name}</Text>
  </TouchableOpacity>
);

const ArticleCard: React.FC<{ item: Article }> = ({ item }) => {
  const router = useRouter();
  return (
    <TouchableOpacity
      style={homeStyles.card}
      onPress={() => router.push(`/posts/${item.id}`)}
    >
      <Image source={{ uri: item.imageUrl || 'https://placehold.co/600x400' }} style={homeStyles.cardImage} />
      <View style={{ padding: 15 }}>
        <Text style={homeStyles.cardTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <View style={homeStyles.cardFooter}>
          <View style={homeStyles.authorInfo}>
            <Image
              source={{ uri: item.author?.avatar || 'https://i.pravatar.cc/150?u=guest' }}
              style={homeStyles.authorAvatar}
            />
            <Text style={homeStyles.authorName}>{item.author?.name || 'Ẩn danh'}</Text>
          </View>
          <View style={homeStyles.likesInfo}>
            <Ionicons name="heart-outline" size={20} color="#e53e3e" />
            <Text style={homeStyles.likesCount}>{item.likesCount || 0}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default function HomeScreen() {
  const { data: categories, isLoading: isLoadingCategories, isError: isErrorCategories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => CategoryService.getAllCategories(),
    staleTime: 1000 * 60 * 5, 
  });

  const { data: articles, isLoading: isLoadingArticles, isError: isErrorArticles } = useQuery({
    queryKey: ['articles', 1, 5],
    queryFn: () => ArticleService.getArticles(1, 5),
    staleTime: 1000 * 30,
  });

  const renderLoader = () => (
    <View style={homeStyles.centerContainer}>
      <ActivityIndicator size="large" color="#007AFF" />
      <Text style={{ marginTop: 10 }}>Đang tải dữ liệu...</Text>
    </View>
  );

  const renderError = () => (
    <View style={homeStyles.centerContainer}>
      <Text style={homeStyles.errorText}>Lỗi tải dữ liệu. Vui lòng kiểm tra kết nối.</Text>
    </View>
  );

  if (isLoadingCategories || isLoadingArticles) {
    return renderLoader();
  }

  if (isErrorCategories || isErrorArticles) {
    return renderError();
  }

  return (
    <SafeAreaView style={homeStyles.container}>
      <ScrollView>
        <View style={homeStyles.header}>
          <Text style={homeStyles.headerTitle}>Chào mừng đến với Blog!</Text>
          <Ionicons name="notifications-outline" size={24} color="#333" />
        </View>

        <View style={homeStyles.section}>
          <Text style={homeStyles.sectionTitle}>Danh mục nổi bật</Text>
          <FlatList
            data={categories}
            renderItem={({ item }) => <CategoryChip item={item} />}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 10 }}
          />
        </View>

        <View style={homeStyles.section}>
          <Text style={homeStyles.sectionTitle}>Bài viết mới nhất</Text>
          {articles?.data?.map((article) => (
            <ArticleCard key={article.id} item={article} />
          ))}
        </View>
        
      </ScrollView>
    </SafeAreaView>
  );
}

const homeStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: { color: 'red', fontSize: 16 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: { fontSize: 24, fontWeight: 'bold' },
  section: { marginVertical: 10 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 20,
    marginBottom: 10,
  },
  categoryChip: {
    backgroundColor: '#007AFF',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginHorizontal: 5,
  },
  categoryText: { color: 'white', fontWeight: '600' },
  card: {
    backgroundColor: "white",
    borderRadius: 15,
    marginHorizontal: 15,
    marginVertical: 8,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardImage: {
    width: "100%",
    height: 180,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  cardTitle: { fontSize: 18, fontWeight: "bold", padding: 15 },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingBottom: 15,
  },
  authorInfo: { flexDirection: "row", alignItems: "center" },
  authorAvatar: { width: 30, height: 30, borderRadius: 15 },
  authorName: { marginLeft: 8, fontWeight: "500" },
  likesInfo: { flexDirection: "row", alignItems: "center" },
  likesCount: { marginLeft: 5, fontWeight: "600" },
});
